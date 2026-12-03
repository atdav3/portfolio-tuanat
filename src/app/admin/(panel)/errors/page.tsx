"use client";

import { useEffect, useState } from "react";
import type { ErrorEntry } from "@/lib/db";

function formatTs(ts: string): string {
  try {
    return new Date(ts).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  } catch {
    return ts;
  }
}

export default function AdminErrorsPage() {
  const [errors, setErrors] = useState<ErrorEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const res = await fetch("/api/admin/errors");
    if (res.ok) setErrors(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (entry: ErrorEntry) => {
    const res = await fetch("/api/admin/errors", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: entry.id }),
    });
    if (res.ok) setErrors((prev) => prev.filter((e) => e.id !== entry.id));
  };

  const clearAll = async () => {
    if (!window.confirm("Xóa toàn bộ báo lỗi?")) return;
    const res = await fetch("/api/admin/errors", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ all: true }),
    });
    if (res.ok) setErrors([]);
  };

  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold">Báo lỗi ({errors.length})</h1>
        <button
          type="button"
          onClick={clearAll}
          className="ml-auto rounded-md border px-3 py-1.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
        >
          Xóa toàn bộ
        </button>
      </div>
      {loading ? (
        <p className="text-sm text-muted-foreground">Đang tải...</p>
      ) : errors.length === 0 ? (
        <p className="text-sm text-muted-foreground">Chưa có báo lỗi nào. Tốt!</p>
      ) : (
        <div className="flex flex-col divide-y">
          {errors.map((entry) => (
            <div key={entry.id} className="py-3">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="min-w-0 flex-1 font-medium text-red-600 dark:text-red-400">{entry.message}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{formatTs(entry.ts)}</span>
                <button
                  type="button"
                  onClick={() => remove(entry)}
                  className="shrink-0 rounded-md border px-2 py-0.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
                >
                  Xóa
                </button>
              </div>
              {entry.url && (
                <p className="mt-1 break-all text-xs text-muted-foreground">{entry.url}</p>
              )}
              {entry.stack && (
                <details className="mt-2">
                  <summary className="cursor-pointer text-xs font-medium text-muted-foreground">Xem stack trace</summary>
                  <pre className="mt-1 overflow-x-auto rounded-lg bg-muted p-3 text-xs leading-relaxed">{entry.stack}</pre>
                </details>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
