"use client";

import { useEffect } from "react";

interface ErrorPayload {
  message: string;
  stack?: string;
  url?: string;
  userAgent?: string;
}

/**
 * Reports uncaught client errors to /api/error-report so the admin
 * panel can list them. Dedupes identical consecutive errors and caps
 * the number of reports per page session to avoid spamming.
 */
export default function ErrorReporter() {
  useEffect(() => {
    let lastMessage = "";
    let lastAt = 0;
    let sent = 0;

    const send = (payload: ErrorPayload) => {
      if (sent >= 5) return;
      const now = Date.now();
      if (payload.message === lastMessage && now - lastAt < 5000) return;
      lastMessage = payload.message;
      lastAt = now;
      sent += 1;
      try {
        fetch("/api/error-report", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          keepalive: true,
        }).catch(() => {});
      } catch {}
    };

    const onError = (event: ErrorEvent) => {
      send({
        message: event.message || "Unknown client error",
        stack: event.error instanceof Error ? event.error.stack : undefined,
        url: window.location.href,
        userAgent: navigator.userAgent,
      });
    };

    const onRejection = (event: PromiseRejectionEvent) => {
      const reason: unknown = event.reason;
      send({
        message:
          reason instanceof Error
            ? reason.message
            : "Unhandled rejection: " + String(reason),
        stack: reason instanceof Error ? reason.stack : undefined,
        url: window.location.href,
        userAgent: navigator.userAgent,
      });
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);

  return null;
}
