import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, verifyPassword, SESSION_COOKIE, SESSION_COOKIE_OPTIONS } from "@/lib/auth";
import { appendLog } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const password = typeof body.password === "string" ? body.password : "";
  if (!verifyPassword(password)) {
    appendLog("auth", "Đăng nhập admin thất bại");
    return NextResponse.json({ error: "Mật khẩu không đúng." }, { status: 401 });
  }
  appendLog("auth", "Đăng nhập admin thành công");
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, createSessionToken(), SESSION_COOKIE_OPTIONS);
  return res;
}
