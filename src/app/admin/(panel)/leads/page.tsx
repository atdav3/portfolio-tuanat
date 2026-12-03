"use client";

import { useEffect, useState } from "react";
import type { Lead } from "@/lib/db";

function formatTs(ts: string): string {
  try {
    return new Date(ts).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  } catch {
    return ts;
  }
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    const res = await fetch("/api/admin/leads");
    if (!res.ok) {
      setError("Không tải được danh sách leads.");
      setLoading(false);
      return;
    }
    setLeads(await res.json());
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const remove = async (lead: Lead) => {
    if (!window.confirm("Xóa lead của " + (lead.name || lead.contact) + "?")) return;
    const res = await fetch("/api/admin/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: lead.id }),
    });
    if (res.ok) setLeads((prev) => prev.filter((l) => l.id !== lead.id));
  };

  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm">
      <h1 className="mb-1 text-lg font-semibold">Leads ({leads.length})</h1>
      <p className="mb-4 text-sm text-muted-foreground">
        Từ form liên hệ (contact) và brief freelance trong chatbot.
      </p>
      {loading ? (
        <p className="text-sm text-muted-foreground">Đang tải...</p>
      ) : error ? (
        <p className="text-sm text-red-500">{error}</p>
      ) : leads.length === 0 ? (
        <p className="text-sm text-muted-foreground">Chưa có lead nào.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase text-muted-foreground">
                <th className="py-2 pr-3 font-medium">Thời gian</th>
                <th className="py-2 pr-3 font-medium">Loại</th>
                <th className="py-2 pr-3 font-medium">Tên</th>
                <th className="py-2 pr-3 font-medium">Liên hệ</th>
                <th className="py-2 pr-3 font-medium">Nội dung</th>
                <th className="py-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b align-top last:border-0">
                  <td className="whitespace-nowrap py-2.5 pr-3 text-xs text-muted-foreground">{formatTs(lead.ts)}</td>
                  <td className="py-2.5 pr-3">
                    <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium">{lead.type}</span>
                  </td>
                  <td className="py-2.5 pr-3 font-medium">{lead.name || "—"}</td>
                  <td className="py-2.5 pr-3">{lead.contact || "—"}</td>
                  <td className="max-w-md whitespace-pre-line py-2.5 pr-3 text-muted-foreground">{lead.message}</td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => remove(lead)}
                      className="rounded-md border px-2.5 py-1 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
