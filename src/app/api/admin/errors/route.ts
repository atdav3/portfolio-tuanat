import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { readErrors, deleteError, clearErrors, appendLog } from "@/lib/db";

export const runtime = "nodejs";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(readErrors());
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  if (body.all === true) {
    clearErrors();
    appendLog("crud", "Xóa toàn bộ báo lỗi");
    return NextResponse.json({ ok: true });
  }
  const id = typeof body.id === "string" ? body.id : "";
  if (!id || !deleteError(id)) {
    return NextResponse.json({ error: "Không tìm thấy báo lỗi" }, { status: 404 });
  }
  appendLog("crud", "Xóa báo lỗi: " + id);
  return NextResponse.json({ ok: true });
}
