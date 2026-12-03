import type { ReactNode } from "react";

/** Admin area has its own chrome - the public navbar/dock/chat are not rendered here. */
export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-dvh bg-muted/40 text-foreground">{children}</div>;
}
