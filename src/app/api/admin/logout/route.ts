import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/lib/auth";
import { appendLog } from "@/lib/db";

export const runtime = "nodejs";

export async function POST() {
  appendLog("auth", "Đăng xuất admin");
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
