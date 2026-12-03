import { NextRequest, NextResponse } from "next/server";
import { existsSync, readFileSync, readdirSync, writeFileSync, unlinkSync } from "fs";
import path from "path";
import { isAdmin } from "@/lib/auth";
import { appendLog } from "@/lib/db";

export const runtime = "nodejs";

const CONTENT_DIR = path.join(process.cwd(), "content");

interface PostMeta {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

function safeSlug(slug: string): string | null {
  return /^[a-z0-9][a-z0-9-]*$/.test(slug) ? slug : null;
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parsePost(raw: string): { meta: Record<string, string>; body: string } {
  const meta: Record<string, string> = {};
  if (!raw.startsWith("---")) return { meta, body: raw };
  const end = raw.indexOf("\n---", 3);
  if (end < 0) return { meta, body: raw };
  const head = raw.slice(3, end);
  for (const line of head.split("\n")) {
    const m = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].trim().replace(/^"(.*)"$/, "$1");
  }
  const body = raw.slice(end + 4).replace(/^\r?\n/, "");
  return { meta, body };
}

function buildPost(meta: Record<string, string>, body: string, existing?: Record<string, string>): string {
  const merged: Record<string, string> = { ...(existing ?? {}), ...meta };
  const order = ["title", "publishedAt", "author", "summary", "image", "updatedAt"];
  const keys = [
    ...order.filter((k) => merged[k] !== undefined),
    ...Object.keys(merged).filter((k) => !order.includes(k)),
  ];
  const head = keys.map((k) => k + ': "' + String(merged[k]).replace(/"/g, '\\"') + '"').join("\n");
  return "---\n" + head + "\n---\n\n" + body.trim() + "\n";
}

function listPosts(): PostMeta[] {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, "");
      const { meta } = parsePost(readFileSync(path.join(CONTENT_DIR, f), "utf8"));
      return {
        slug,
        title: meta.title || slug,
        publishedAt: meta.publishedAt || "",
        summary: meta.summary || "",
      };
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export async function GET(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const slug = req.nextUrl.searchParams.get("slug");
  if (slug) {
    const safe = safeSlug(slug);
    if (!safe) return NextResponse.json({ error: "Slug không hợp lệ" }, { status: 400 });
    const file = path.join(CONTENT_DIR, safe + ".mdx");
    if (!existsSync(file)) return NextResponse.json({ error: "Không tìm thấy bài viết" }, { status: 404 });
    const { meta, body } = parsePost(readFileSync(file, "utf8"));
    return NextResponse.json({
      slug: safe,
      title: meta.title || "",
      publishedAt: meta.publishedAt || "",
      summary: meta.summary || "",
      content: body,
    });
  }
  return NextResponse.json(listPosts());
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const publishedAt = typeof body.publishedAt === "string" && body.publishedAt ? body.publishedAt : new Date().toISOString().slice(0, 10);
  const summary = typeof body.summary === "string" ? body.summary : "";
  const content = typeof body.content === "string" ? body.content : "";
  if (!title) return NextResponse.json({ error: "Thiếu tiêu đề" }, { status: 400 });
  let slug = slugify(title);
  if (!slug) return NextResponse.json({ error: "Không tạo được slug từ tiêu đề" }, { status: 400 });
  let suffix = 2;
  while (existsSync(path.join(CONTENT_DIR, slug + ".mdx"))) {
    slug = slugify(title) + "-" + suffix;
    suffix += 1;
  }
  const raw = buildPost({ title, publishedAt, summary, author: "Trần Anh Tuấn" }, content);
  writeFileSync(path.join(CONTENT_DIR, slug + ".mdx"), raw, "utf8");
  appendLog("crud", "Tạo bài blog: " + slug);
  return NextResponse.json({ ok: true, slug });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const slug = typeof body.slug === "string" ? safeSlug(body.slug) : null;
  if (!slug) return NextResponse.json({ error: "Slug không hợp lệ" }, { status: 400 });
  const file = path.join(CONTENT_DIR, slug + ".mdx");
  if (!existsSync(file)) return NextResponse.json({ error: "Không tìm thấy bài viết" }, { status: 404 });
  const existing = parsePost(readFileSync(file, "utf8"));
  const meta: Record<string, string> = {};
  if (typeof body.title === "string") meta.title = body.title;
  if (typeof body.publishedAt === "string") meta.publishedAt = body.publishedAt;
  if (typeof body.summary === "string") meta.summary = body.summary;
  const content = typeof body.content === "string" ? body.content : existing.body;
  writeFileSync(file, buildPost(meta, content, existing.meta), "utf8");
  appendLog("crud", "Sửa bài blog: " + slug);
  return NextResponse.json({ ok: true, slug });
}

export async function DELETE(req: NextRequest) {
  if (!(await isAdmin())) return unauthorized();
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const slug = typeof body.slug === "string" ? safeSlug(body.slug) : null;
  if (!slug) return NextResponse.json({ error: "Slug không hợp lệ" }, { status: 400 });
  const file = path.join(CONTENT_DIR, slug + ".mdx");
  if (!existsSync(file)) return NextResponse.json({ error: "Không tìm thấy bài viết" }, { status: 404 });
  unlinkSync(file);
  appendLog("crud", "Xóa bài blog: " + slug);
  return NextResponse.json({ ok: true });
}
