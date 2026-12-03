"use client";

import { useEffect, useState } from "react";

interface PostMeta {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
}

interface FormState {
  slug: string;
  title: string;
  publishedAt: string;
  summary: string;
  content: string;
}

const EMPTY: FormState = { slug: "", title: "", publishedAt: "", summary: "", content: "" };

const inputClass =
  "w-full rounded-lg border bg-background px-3 py-2 text-sm shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";
const labelClass = "flex flex-col gap-1 text-sm font-medium";

export default function AdminBlogPage() {
  const [posts, setPosts] = useState<PostMeta[]>([]);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const editing = form.slug !== "";

  const load = async () => {
    const res = await fetch("/api/admin/blog");
    if (res.ok) setPosts(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const set = (patch: Partial<FormState>) => setForm((f) => ({ ...f, ...patch }));

  const edit = async (slug: string) => {
    setError("");
    const res = await fetch("/api/admin/blog?slug=" + encodeURIComponent(slug));
    if (!res.ok) {
      setError("Không tải được nội dung bài viết.");
      return;
    }
    const data = await res.json();
    setForm({
      slug: data.slug,
      title: data.title,
      publishedAt: data.publishedAt,
      summary: data.summary,
      content: data.content,
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    const res = await fetch("/api/admin/blog", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Lưu thất bại.");
      return;
    }
    const data = await res.json().catch(() => ({}));
    setNotice(
      (editing ? "Đã lưu bài viết." : "Đã tạo bài viết mới: " + (data.slug || "")) +
        " Thay đổi blog chỉ áp dụng sau khi rebuild — dùng nút Rebuild bên dưới."
    );
    setForm(EMPTY);
    load();
  };

  const remove = async (post: PostMeta) => {
    if (!window.confirm("Xóa bài viết \"" + post.title + "\"? File MDX sẽ bị xóa vĩnh viễn.")) return;
    const res = await fetch("/api/admin/blog", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: post.slug }),
    });
    if (res.ok) {
      if (form.slug === post.slug) setForm(EMPTY);
      load();
    }
  };

  const rebuild = async () => {
    if (!window.confirm("Rebuild & khởi động lại server? Trang web sẽ gián đoạn khoảng 1-2 phút.")) return;
    const res = await fetch("/api/admin/rebuild", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    if (res.ok) setNotice(data.message || "Đã kích hoạt rebuild.");
    else setError(data.error || "Không kích hoạt được rebuild.");
  };

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
        <p className="font-medium">Lưu ý: nội dung blog được biên dịch lúc build.</p>
        <p className="mt-1">
          Tạo / sửa / xóa bài ở đây sẽ ghi vào file MDX trong thư mục content/, nhưng thay đổi chỉ xuất hiện trên
          trang web sau khi rebuild. Bấm nút dưới đây để rebuild &amp; khởi động lại server ngay trên máy này
          (mất khoảng 1-2 phút), hoặc tự chạy <code className="rounded bg-black/10 px-1">npm.cmd run build</code> rồi
          khởi động lại server thủ công.
        </p>
        <button
          type="button"
          onClick={rebuild}
          className="mt-3 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          Rebuild &amp; restart server
        </button>
        {notice && <p className="mt-3 text-emerald-600 dark:text-emerald-400">{notice}</p>}
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <h1 className="mb-4 text-lg font-semibold">Bài viết ({posts.length})</h1>
        {loading ? (
          <p className="text-sm text-muted-foreground">Đang tải...</p>
        ) : (
          <ul className="flex flex-col divide-y">
            {posts.map((post) => (
              <li key={post.slug} className="flex flex-wrap items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug">{post.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {post.slug} · {post.publishedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => edit(post.slug)}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent"
                >
                  Sửa
                </button>
                <button
                  type="button"
                  onClick={() => remove(post)}
                  className="rounded-md border px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">{editing ? "Sửa bài viết: " + form.slug : "Tạo bài viết mới"}</h2>
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>
              Tiêu đề *
              <input value={form.title} onChange={(e) => set({ title: e.target.value })} required className={inputClass} />
            </label>
            <label className={labelClass}>
              Ngày đăng (YYYY-MM-DD)
              <input value={form.publishedAt} onChange={(e) => set({ publishedAt: e.target.value })} placeholder="2026-12-03" className={inputClass} />
            </label>
          </div>
          {!editing && (
            <p className="text-xs text-muted-foreground">Slug sẽ tự sinh từ tiêu đề khi tạo bài.</p>
          )}
          <label className={labelClass}>
            Tóm tắt (summary)
            <textarea value={form.summary} onChange={(e) => set({ summary: e.target.value })} rows={2} className={inputClass} />
          </label>
          <label className={labelClass}>
            Nội dung (MDX)
            <textarea
              value={form.content}
              onChange={(e) => set({ content: e.target.value })}
              rows={16}
              className={inputClass + " font-mono text-[13px] leading-relaxed"}
              placeholder="# Tiêu đề\n\nNội dung bài viết dạng Markdown/MDX..."
            />
          </label>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:opacity-50"
            >
              {saving ? "Đang lưu..." : editing ? "Lưu thay đổi" : "Tạo bài viết"}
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
