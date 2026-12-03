import { NextRequest, NextResponse } from "next/server";
import { appendError, appendLog } from "@/lib/db";

export const runtime = "nodejs";

/** Public endpoint: stores a client-side error report for the admin panel. */
export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
  if (!message) {
    return NextResponse.json({ error: "Missing message" }, { status: 400 });
  }
  let entryId: string | undefined;
  try {
    entryId = appendError({
      message,
      stack: typeof body.stack === "string" ? body.stack.slice(0, 8000) : undefined,
      url: typeof body.url === "string" ? body.url.slice(0, 500) : undefined,
      userAgent: typeof body.userAgent === "string" ? body.userAgent.slice(0, 500) : undefined,
    }).id;
  } catch {
    // Storage unavailable (read-only deploy like Vercel): still ack the
    // report - error reporting must never surface as another error.
  }
  appendLog("error", "Báo lỗi mới: " + message.slice(0, 120));
  return NextResponse.json({ ok: true, id: entryId });
}
