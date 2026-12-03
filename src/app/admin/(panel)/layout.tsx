import type { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LogoutButton from "./logout-button";

const NAV = [
  { href: "/admin", label: "Tổng quan" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/projects", label: "Dự án" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/logs", label: "Nhật ký" },
  { href: "/admin/errors", label: "Lỗi" },
];

export default async function AdminPanelLayout({ children }: { children: ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6">
      <header className="flex flex-wrap items-center gap-3">
        <div className="flex flex-col">
          <span className="text-lg font-bold leading-tight">Quản trị Portfolio</span>
          <span className="text-xs text-muted-foreground">Dữ liệu động lưu tại thư mục data/ trên máy này</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg border bg-background px-3 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
          >
            ← Về trang chủ
          </Link>
          <LogoutButton />
        </div>
      </header>
      <nav className="flex flex-wrap gap-2">
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border bg-card px-4 py-1.5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <main className="flex flex-col gap-6 pb-16">{children}</main>
    </div>
  );
}
