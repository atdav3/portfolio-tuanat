import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { readLogs, deleteLog, clearLogs, appendLog } from "@/lib/db";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const type = req.nextUrl.searchParams.get("type") || undefined;
  return NextResponse.json(readLogs(type));
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (body.all === true) {
    clearLogs();
    appendLog("crud", "Xóa toàn bộ nhật ký");
    return NextResponse.json({ ok: true });
  }
  const id = typeof body.id === "string" ? body.id : "";
  if (!id || !deleteLog(id)) {
    return NextResponse.json({ error: "Không tìm thấy dòng log" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
