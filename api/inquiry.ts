import type { IncomingMessage, ServerResponse } from "node:http";

export type InquiryPayload = {
  fullName?: unknown;
  organization?: unknown;
  email?: unknown;
  phone?: unknown;
  country?: unknown;
  inquiryType?: unknown;
  projectStage?: unknown;
  message?: unknown;
  selectedTopic?: unknown;
  website?: unknown;
};

type ApiRequest = IncomingMessage & {
  method?: string;
  body?: unknown;
};

type ApiResponse = ServerResponse & {
  status?: (code: number) => ApiResponse;
  json?: (body: unknown) => void;
};

const FROM_EMAIL = "Africa Climate Actions <noreply@africaclimateactions.com>";
const DEFAULT_INBOX = "info@africaclimateactions.com";
const PROJECTS_INBOX = "projects@africaclimateactions.com";
const PARTNERSHIPS_INBOX = "partnerships@africaclimateactions.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res: ApiResponse, statusCode: number, payload: Record<string, unknown>) {
  if (typeof res.status === "function") {
    const next = res.status(statusCode);
    if (typeof next.json === "function") {
      next.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(payload));
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function resolveRecipient(inquiryType: string): string {
  const normalized = inquiryType.toLowerCase();
  if (normalized.includes("partnership")) {
    return PARTNERSHIPS_INBOX;
  }
  if (normalized.includes("project")) {
    return PROJECTS_INBOX;
  }
  return DEFAULT_INBOX;
}

async function readRequestBody(req: ApiRequest): Promise<InquiryPayload> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === "string") {
      return JSON.parse(req.body) as InquiryPayload;
    }
    if (typeof req.body === "object") {
      return req.body as InquiryPayload;
    }
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  if (!raw) return {};
  return JSON.parse(raw) as InquiryPayload;
}

function buildEmailHtml(fields: {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  country: string;
  inquiryType: string;
  projectStage: string;
  selectedTopic: string;
  message: string;
}): string {
  const rows: [string, string][] = [
    ["Full Name", fields.fullName],
    ["Organization", fields.organization || "Not provided"],
    ["Work Email", fields.email],
    ["Phone", fields.phone || "Not provided"],
    ["Country", fields.country || "Not provided"],
    ["Inquiry Type", fields.inquiryType],
    ["Selected Topic", fields.selectedTopic || fields.inquiryType],
    ["Project Stage", fields.projectStage || "Not provided"],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #e2e8e3;font-weight:600;color:#073F2E;width:160px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border-bottom:1px solid #e2e8e3;color:#1e2925;">${escapeHtml(val)}</td></tr>`,
    )
    .join("");

  const escapedMessage = escapeHtml(fields.message).replace(/\r?\n/g, "<br />");

  return `<!doctype html>
<html>
  <body style="font-family:Arial,Helvetica,sans-serif;background:#f4faf5;margin:0;padding:24px;color:#1e2925;">
    <div style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #d8e5db;border-radius:12px;overflow:hidden;">
      <div style="background:#073F2E;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:18px;">New Website Inquiry — Africa Climate Actions PLC</h2>
      </div>
      <div style="padding:20px 24px;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${tableRows}
        </table>
        <div style="margin-top:20px;padding:16px;background:#f8fbf8;border:1px solid #e2e8e3;border-radius:8px;">
          <div style="font-weight:600;color:#073F2E;margin-bottom:8px;font-size:13px;">Message</div>
          <div style="font-size:14px;line-height:1.6;color:#1e2925;">${escapedMessage}</div>
        </div>
      </div>
    </div>
  </body>
</html>`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    sendJson(res, 405, { ok: false, error: "Method not allowed. Use POST." });
    return;
  }

  let body: InquiryPayload;
  try {
    body = await readRequestBody(req);
  } catch {
    sendJson(res, 400, { ok: false, error: "Invalid JSON request body." });
    return;
  }

  const honeypot = asTrimmedString(body.website);
  if (honeypot) {
    sendJson(res, 200, { ok: true });
    return;
  }

  const fullName = asTrimmedString(body.fullName);
  const organization = asTrimmedString(body.organization);
  const email = asTrimmedString(body.email).toLowerCase();
  const phone = asTrimmedString(body.phone);
  const country = asTrimmedString(body.country);
  const inquiryType = asTrimmedString(body.inquiryType);
  const projectStage = asTrimmedString(body.projectStage);
  const selectedTopic = asTrimmedString(body.selectedTopic);
  const message = asTrimmedString(body.message);

  if (!fullName) {
    sendJson(res, 400, { ok: false, error: "Full name is required." });
    return;
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    sendJson(res, 400, { ok: false, error: "A valid work email address is required." });
    return;
  }
  if (!inquiryType) {
    sendJson(res, 400, { ok: false, error: "Inquiry type is required." });
    return;
  }
  if (!message) {
    sendJson(res, 400, { ok: false, error: "Message is required." });
    return;
  }

  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    sendJson(res, 500, {
      ok: false,
      error: "Email service is not configured on the server.",
    });
    return;
  }

  const recipient = resolveRecipient(inquiryType);
  const subject = organization
    ? `New Inquiry (${inquiryType}) — ${fullName} (${organization})`
    : `New Inquiry (${inquiryType}) — ${fullName}`;

  const html = buildEmailHtml({
    fullName,
    organization,
    email,
    phone,
    country,
    inquiryType,
    projectStage,
    selectedTopic,
    message,
  });

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [recipient],
        reply_to: email,
        subject,
        html,
      }),
    });

    if (!resendResponse.ok) {
      sendJson(res, 502, {
        ok: false,
        error: "Unable to send your inquiry right now. Please try again later.",
      });
      return;
    }

    sendJson(res, 200, { ok: true });
  } catch {
    sendJson(res, 502, {
      ok: false,
      error: "Unable to reach the email service. Please try again later.",
    });
  }
}
