"use client";

import { useEffect, useState } from "react";
import type { DbProject } from "@/lib/db";

interface FormState {
  id: string;
  title: string;
  href: string;
  dates: string;
  active: boolean;
  descEn: string;
  descVi: string;
  technologies: string;
  website: string;
  source: string;
  image: string;
}

const EMPTY: FormState = {
  id: "",
  title: "",
  href: "",
  dates: "",
  active: true,
  descEn: "",
  descVi: "",
  technologies: "",
  website: "",
  source: "",
  image: "",
};

function toForm(p: DbProject): FormState {
  return {
    id: p.id,
    title: p.title,
    href: p.href,
    dates: p.dates,
    active: p.active,
    descEn: p.description.en,
    descVi: p.description.vi,
    technologies: p.technologies.join(", "),
    website: p.links.find((l) => l.type === "Website")?.href ?? "",
    source: p.links.find((l) => l.type === "Source")?.href ?? "",
    image: p.image,
  };
}

const inputClass =
  "w-full rounded-lg border bg-background px-3 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelClass = "flex flex-col gap-1 text-sm font-medium";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<DbProject[]>([]);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const editing = form.id !== "";

  const load = async () => {
    const res = await fetch("/api/admin/projects");
    if (res.ok) setProjects(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const links = [
      form.website ? { type: "Website", href: form.website } : null,
      form.source ? { type: "Source", href: form.source } : null,
    ].filter(Boolean);
    const payload = {
      id: form.id || undefined,
      title: form.title,
      href: form.href || form.website || form.source || "#projects",
      dates: form.dates,
      active: form.active,
      description: { en: form.descEn, vi: form.descVi },
      technologies: form.technologies,
      links,
      image: form.image,
    };
    const res = await fetch("/api/admin/projects", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Lưu thất bại.");
      return;
    }
    setForm(EMPTY);
    load();
  };

  const remove = async (p: DbProject) => {
    if (!window.confirm("Xóa dự án \"" + p.title + "\"?")) return;
    const res = await fetch("/api/admin/projects", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: p.id }),
    });
    if (res.ok) {
      if (form.id === p.id) setForm(EMPTY);
      load();
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <h1 className="mb-4 text-lg font-semibold">Dự án ({projects.length})</h1>
        {loading ? (
          <p className="text-sm text-muted-foreground">Đang tải...</p>
        ) : projects.length === 0 ? (
          <p className="text-sm text-muted-foreground">Chưa có dự án nào.</p>
        ) : (
          <ul className="flex flex-col divide-y">
            {projects.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug">{p.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {p.dates} · {p.active ? "Đang hiển thị" : "Đã ẩn"} · {p.technologies.join(", ")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setForm(toForm(p))}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => remove(p)}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-3 text-xs text-muted-foreground">
          Thay đổi áp dụng ngay trên trang chủ sau khi tải lại trang — không cần rebuild.
        </p>
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">{editing ? "Sửa dự án" : "Thêm dự án mới"}</h2>
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Tiêu đề *
            <input value={form.title} onChange={(e) => set({ title: e.target.value })} required className={inputClass} />
          </label>
          <label className={labelClass}>
            Thời gian (dates)
            <input value={form.dates} onChange={(e) => set({ dates: e.target.value })} placeholder="Nov 2026" className={inputClass} />
          </label>
          <label className={labelClass + " sm:col-span-2"}>
            Mô tả (EN)
            <textarea value={form.descEn} onChange={(e) => set({ descEn: e.target.value })} rows={3} className={inputClass} />
          </label>
          <label className={labelClass + " sm:col-span-2"}>
            Mô tả (VI)
            <textarea value={form.descVi} onChange={(e) => set({ descVi: e.target.value })} rows={3} className={inputClass} />
          </label>
          <label className={labelClass + " sm:col-span-2"}>
            Công nghệ (cách nhau bằng dấu phẩy)
            <input value={form.technologies} onChange={(e) => set({ technologies: e.target.value })} placeholder="Next.js, React, TypeScript" className={inputClass} />
          </label>
          <label className={labelClass}>
            Link website
            <input value={form.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://..." className={inputClass} />
          </label>
          <label className={labelClass}>
            Link mã nguồn (Source)
            <input value={form.source} onChange={(e) => set({ source: e.target.value })} placeholder="https://github.com/..." className={inputClass} />
          </label>
          <label className={labelClass}>
            Đường dẫn ảnh (image)
            <input value={form.image} onChange={(e) => set({ image: e.target.value })} placeholder="/projects/ten-anh.jpg" className={inputClass} />
          </label>
          <label className={labelClass}>
            Link chính (href)
            <input value={form.href} onChange={(e) => set({ href: e.target.value })} placeholder="Để trống = dùng link website/source" className={inputClass} />
          </label>
          <label className="flex items-center gap-2 text-sm font-medium sm:col-span-2">
            <input type="checkbox" checked={form.active} onChange={(e) => set({ active: e.target.checked })} className="size-4" />
            Đang hiển thị trên trang chủ (active)
          </label>
          {error && <p className="text-sm text-red-500 sm:col-span-2">{error}</p>}
          <div className="flex gap-2 sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? "Đang lưu..." : editing ? "Lưu thay đổi" : "Thêm dự án"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => setForm(EMPTY)}
                className="inline-flex h-10 items-center rounded-full border bg-background px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
              >
                Hủy sửa
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
