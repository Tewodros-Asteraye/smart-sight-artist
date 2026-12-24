import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LetsTalkPage } from "./engagement-pages";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

function fillValidInquiry() {
  fireEvent.change(screen.getByLabelText("Full name *"), { target: { value: "Amina Example" } });
  fireEvent.change(screen.getByLabelText("Organization"), {
    target: { value: "Climate Systems Ltd" },
  });
  fireEvent.change(screen.getByLabelText("Work email *"), {
    target: { value: "amina@example.org" },
  });
  fireEvent.change(screen.getByLabelText("Phone number"), {
    target: { value: "+251 900 000 000" },
  });
  fireEvent.change(screen.getByLabelText("Country"), { target: { value: "Ethiopia" } });
  fireEvent.change(screen.getByLabelText("Inquiry type *"), {
    target: { value: "Climate Project Development" },
  });
  fireEvent.change(screen.getByLabelText("Project stage"), {
    target: { value: "Feasibility Assessment" },
  });
  fireEvent.change(screen.getByLabelText("Message *"), {
    target: { value: "We are assessing a biogas concept." },
  });
  fireEvent.click(screen.getByRole("checkbox"));
}

describe("Let’s Talk email inquiry functionality", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits the inquiry to /api/inquiry, shows loading state, clears inputs, and shows success message", async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    render(<LetsTalkPage />);
    fillValidInquiry();

    fireEvent.submit(document.querySelector(".talk-form")!);

    expect(screen.getByRole("button", { name: /Sending inquiry/i })).toBeDisabled();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(url).toBe("/api/inquiry");
    expect(init?.method).toBe("POST");
    const sentBody = JSON.parse(String(init?.body));
    expect(sentBody).toMatchObject({
      fullName: "Amina Example",
      organization: "Climate Systems Ltd",
      email: "amina@example.org",
      phone: "+251 900 000 000",
      country: "Ethiopia",
      inquiryType: "Climate Project Development",
      projectStage: "Feasibility Assessment",
      message: "We are assessing a biogas concept.",
    });

    resolveFetch(
      new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    await waitFor(() => {
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(dialog).toHaveTextContent("Inquiry Sent Successfully!");
      expect(dialog).toHaveTextContent(
        "Thank you for contacting Africa Climate Actions PLC. Your message has been successfully received. Our team will review your inquiry and get back to you.",
      );
    });

    expect((screen.getByLabelText("Full name *") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Work email *") as HTMLInputElement).value).toBe("");
    expect((screen.getByLabelText("Message *") as HTMLTextAreaElement).value).toBe("");
    expect(screen.getByRole("button", { name: /Send inquiry/i })).not.toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /Continue Exploring/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows an inline error message when /api/inquiry returns an error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: false, error: "Server busy. Please try again." }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<LetsTalkPage />);
    fillValidInquiry();

    fireEvent.submit(document.querySelector(".talk-form")!);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Server busy. Please try again.");
    });
    expect((screen.getByLabelText("Full name *") as HTMLInputElement).value).toBe("Amina Example");
  });

  it("requires consent checkbox before submitting the inquiry", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    render(<LetsTalkPage />);
    fireEvent.change(screen.getByLabelText("Full name *"), { target: { value: "Amina Example" } });
    fireEvent.change(screen.getByLabelText("Work email *"), { target: { value: "amina@example.org" } });
    fireEvent.change(screen.getByLabelText("Message *"), { target: { value: "Inquiry text" } });

    fireEvent.submit(document.querySelector(".talk-form")!);

    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("renders all four direct contact email addresses as clickable mailto links", () => {
    render(<LetsTalkPage />);

    const directContactAside = document.querySelector(".talk-direct-contact")!;
    expect(directContactAside).toBeInTheDocument();

    expect(
      directContactAside.querySelector('a[href="mailto:info@africaclimateactions.com"]'),
    ).toBeInTheDocument();
    expect(
      directContactAside.querySelector('a[href="mailto:biruk@africaclimateactions.com"]'),
    ).toBeInTheDocument();
    expect(
      directContactAside.querySelector('a[href="mailto:projects@africaclimateactions.com"]'),
    ).toBeInTheDocument();
    expect(
      directContactAside.querySelector('a[href="mailto:partnerships@africaclimateactions.com"]'),
    ).toBeInTheDocument();
  });
});
