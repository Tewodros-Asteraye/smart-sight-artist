import { afterEach, describe, expect, it, vi } from "vitest";
import handler, { escapeHtml, resolveRecipient } from "../../../api/inquiry";

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let body: unknown = undefined;

  const res = {
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      body = payload;
    },
    end(raw?: string) {
      if (raw) body = JSON.parse(raw);
    },
    getStatus: () => statusCode,
    getBody: () => body,
    getHeaders: () => headers,
  };

  return res;
}

describe("api/inquiry handler", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete process.env["RESEND_API_KEY"];
  });

  it("rejects non-POST requests with 405", async () => {
    const res = createMockRes();
    await handler({ method: "GET" } as never, res as never);
    expect(res.getStatus()).toBe(405);
    expect(res.getBody()).toMatchObject({ ok: false });
  });

  it("returns 200 { ok: true } for honeypot submissions without calling Resend", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          fullName: "Bot",
          email: "bot@example.com",
          inquiryType: "General Inquiry",
          message: "Spam",
          website: "https://spam.example",
        },
      } as never,
      res as never,
    );

    expect(res.getStatus()).toBe(200);
    expect(res.getBody()).toEqual({ ok: true });
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("validates required fields and email format", async () => {
    const res = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          fullName: "Amina",
          email: "not-an-email",
          inquiryType: "General Inquiry",
          message: "Hello",
        },
      } as never,
      res as never,
    );

    expect(res.getStatus()).toBe(400);
    expect(res.getBody()).toMatchObject({ ok: false });
  });

  it("routes recipients by inquiryType, escapes HTML, and posts to Resend", async () => {
    process.env["RESEND_API_KEY"] = "re_test_key";
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ id: "email_123" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    expect(resolveRecipient("Climate Project Development")).toBe("projects@africaclimateactions.com");
    expect(resolveRecipient("Partnerships & Research")).toBe("partnerships@africaclimateactions.com");
    expect(resolveRecipient("General Inquiry")).toBe("info@africaclimateactions.com");
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );

    const res = createMockRes();
    await handler(
      {
        method: "POST",
        body: {
          fullName: "Amina <Test>",
          organization: "Eco & Co",
          email: "AMINA@example.org",
          phone: "+251 900 000 000",
          country: "Ethiopia",
          inquiryType: "Partnerships & Research",
          projectStage: "Concept Development",
          message: "Hello <b>team</b>",
          website: "",
        },
      } as never,
      res as never,
    );

    expect(res.getStatus()).toBe(200);
    expect(res.getBody()).toEqual({ ok: true });
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    const sent = JSON.parse(String(init?.body));
    expect(sent.from).toBe("Africa Climate Actions <noreply@africaclimateactions.com>");
    expect(sent.to).toEqual(["partnerships@africaclimateactions.com"]);
    expect(sent.reply_to).toBe("amina@example.org");
    expect(sent.html).toContain("Amina &lt;Test&gt;");
    expect(sent.html).toContain("Hello &lt;b&gt;team&lt;/b&gt;");
    expect(sent.html).not.toContain("<b>team</b>");
  });
});
