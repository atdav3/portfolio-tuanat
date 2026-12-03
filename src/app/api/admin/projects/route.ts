import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getProjects, upsertProject, deleteProject, appendLog, newId, type DbProject } from "@/lib/db";

export const runtime = "nodejs";

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function strList(value: unknown): string[] {
  if (Array.isArray(value)) return value.filter((x): x is string => typeof x === "string");
  if (typeof value === "string") return value.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
}

function toProject(body: Record<string, unknown>, existing?: DbProject): DbProject {
  const desc = (body.description ?? {}) as Record<string, unknown>;
  const links = Array.isArray(body.links)
    ? (body.links as Record<string, unknown>[])
        .map((l) => ({ type: str(l.type), href: str(l.href) }))
        .filter((l) => l.href)
    : existing?.links ?? [];
  const relatedBlogs = Array.isArray(body.relatedBlogs)
    ? (body.relatedBlogs as Record<string, unknown>[])
        .map((b) => ({ slug: str(b.slug), title: str(b.title) }))
        .filter((b) => b.slug)
    : existing?.relatedBlogs ?? [];
  return {
    id: str(body.id, existing?.id || newId()),
    title: str(body.title, existing?.title || ""),
    href: str(body.href, existing?.href || "#projects"),
    dates: str(body.dates, existing?.dates || ""),
    active: typeof body.active === "boolean" ? body.active : existing?.active ?? true,
    description: {
      en: str(desc.en, existing?.description.en || ""),
      vi: str(desc.vi, existing?.description.vi || ""),
    },
    technologies: strList(body.technologies ?? existing?.technologies),
    links,
    image: str(body.image, existing?.image || ""),
    video: str(body.video, existing?.video || ""),
    relatedBlogs,
  };
}

export async function GET() {
  if (!(await isAdmin())) return unauthorized();
  return NextResponse.json(getProjects(false));
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const project = toProject(body);
  if (!project.title) return NextResponse.json({ error: "Thiếu tiêu đề" }, { status: 400 });
  upsertProject(project);
  appendLog("crud", "Thêm dự án: " + project.title);
  return NextResponse.json({ ok: true, project });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const existing = getProjects(false).find((p) => p.id === body.id);
  if (!existing) return NextResponse.json({ error: "Không tìm thấy dự án" }, { status: 404 });
  const project = toProject(body, existing);
  upsertProject(project);
  appendLog("crud", "Sửa dự án: " + project.title);
  return NextResponse.json({ ok: true, project });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const id = str(body.id);
  const existing = getProjects(false).find((p) => p.id === id);
  if (!existing || !deleteProject(id)) {
    return NextResponse.json({ error: "Không tìm thấy dự án" }, { status: 404 });
  }
  appendLog("crud", "Xóa dự án: " + existing.title);
  return NextResponse.json({ ok: true });
}
