"use client";

import { useEffect, useState } from "react";
import type { LogEntry } from "@/lib/db";

function formatTs(ts: string): string {
  try {
    return new Date(ts).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  } catch {
    return ts;
  }
}

const TYPE_OPTIONS = ["", "auth", "crud", "lead", "error"];

export default function AdminLogsPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async (selected: string) => {
    setLoading(true);
    const url = selected ? "/api/admin/logs?type=" + encodeURIComponent(selected) : "/api/admin/logs";
    const res = await fetch(url);
    if (res.ok) setLogs(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load(type);
  }, [type]);

  const remove = async (log: LogEntry) => {
    const res = await fetch("/api/admin/logs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: log.id }),
    });
    if (res.ok) setLogs((prev) => prev.filter((l) => l.id !== log.id));
  };

  const clearAll = async () => {
    if (!window.confirm("Xóa toàn bộ nhật ký?")) return;
    const res = await fetch("/api/admin/logs", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ all: true }),
    });
    if (res.ok) load(type);
  };

  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold">Nhật ký ({logs.length})</h1>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="h-9 rounded-lg border bg-background px-2 text-sm shadow-sm outline-none"
          aria-label="Lọc theo loại"
        >
          {TYPE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option === "" ? "Tất cả loại" : option}
            </option>
          ))}
        </select>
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
      ) : logs.length === 0 ? (
        <p className="text-sm text-muted-foreground">Không có dòng nhật ký nào.</p>
      ) : (
        <ul className="flex flex-col divide-y">
          {logs.map((log) => (
            <li key={log.id} className="flex flex-wrap items-baseline gap-x-3 py-2 text-sm">
              <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium">{log.type}</span>
              <span className="min-w-0 flex-1">{log.detail}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{formatTs(log.ts)}</span>
              <button
                type="button"
                onClick={() => remove(log)}
                className="shrink-0 rounded-md border px-2 py-0.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
