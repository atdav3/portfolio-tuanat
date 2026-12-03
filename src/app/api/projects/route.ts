import { NextResponse } from "next/server";
import { getProjects } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Public endpoint: active projects from data/db.json (managed in /admin). */
export async function GET() {
  return NextResponse.json(getProjects(true), {
    headers: { "Cache-Control": "no-store" },
  });
}
