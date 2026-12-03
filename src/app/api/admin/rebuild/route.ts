import { NextResponse } from "next/server";
import { spawn } from "child_process";
import path from "path";
import { isAdmin } from "@/lib/auth";
import { appendLog } from "@/lib/db";

export const runtime = "nodejs";

/**
 * Triggers scripts/rebuild.ps1 detached: it waits for this response to
 * finish, stops the server on port 3000, rebuilds and starts it again.
 * Needed after blog content changes (MDX is compiled at build time).
 */
export async function POST() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const script = path.join(process.cwd(), "scripts", "rebuild.ps1");
  try {
    const child = spawn(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", script],
      { detached: true, stdio: "ignore", windowsHide: true }
    );
    child.unref();
  } catch (error) {
    return NextResponse.json(
      { error: "Không khởi chạy được script rebuild: " + String(error) },
      { status: 500 }
    );
  }
  appendLog("crud", "Kích hoạt rebuild & restart server từ admin");
  return NextResponse.json({
    ok: true,
    message: "Đã kích hoạt rebuild. Server sẽ ngừng trong vài giây, build lại và khởi động lại sau khoảng 1-2 phút.",
  });
}
