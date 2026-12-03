import { NextRequest, NextResponse } from "next/server";
import { addLead, appendLog } from "@/lib/db";

export const runtime = "nodejs";

/** Public endpoint: stores a contact-form or chatbot lead in data/db.json. */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 200) : "";
  const contact = typeof body.contact === "string" ? body.contact.trim().slice(0, 200) : "";
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 5000) : "";
  const type = body.type === "freelance" ? "freelance" : "contact";
  if (!message || (!name && !contact)) {
    return NextResponse.json({ error: "Missing lead fields" }, { status: 400 });
  }
  let leadId: string | undefined;
  try {
    leadId = addLead({ type, name, contact, message }).id;
  } catch {
    // Storage unavailable (read-only deploy like Vercel): accept the lead
    // anyway - the endpoint must not 500 because persistence failed.
  }
  appendLog("lead", "Lead mới (" + type + ") từ " + (name || contact));
  return NextResponse.json({ ok: true, id: leadId });
}
