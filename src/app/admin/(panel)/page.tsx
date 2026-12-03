import Link from "next/link";
import { readDb, readLogs, readErrors } from "@/lib/db";

export const dynamic = "force-dynamic";

function formatTs(ts: string): string {
  try {
    return new Date(ts).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" });
  } catch {
    return ts;
  }
}

export default async function AdminDashboardPage() {
  const db = readDb();
  const logs = readLogs();
  const errors = readErrors();
  const cards = [
    { label: "Leads", value: db.leads.length, href: "/admin/leads" },
    { label: "Dự án", value: db.projects.length, href: "/admin/projects" },
    { label: "Dòng nhật ký", value: logs.length, href: "/admin/logs" },
    { label: "Báo lỗi", value: errors.length, href: "/admin/errors" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border bg-card p-5 shadow-sm transition-colors hover:bg-accent/50"
          >
            <div className="text-3xl font-bold">{card.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{card.label}</div>
          </Link>
        ))}
      </div>
      <section className="rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="mb-3 text-base font-semibold">Nhật ký gần nhất</h2>
        {logs.length === 0 ? (
          <p className="text-sm text-muted-foreground">Chưa có dòng nhật ký nào.</p>
        ) : (
          <ul className="flex flex-col divide-y">
            {logs.slice(0, 5).map((log) => (
              <li key={log.id} className="flex flex-wrap items-baseline gap-x-3 py-2 text-sm">
                <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium">{log.type}</span>
                <span className="min-w-0 flex-1">{log.detail}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{formatTs(log.ts)}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
