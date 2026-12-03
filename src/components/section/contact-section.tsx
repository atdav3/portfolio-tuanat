"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Mail, Send } from "lucide-react";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { useLanguage } from "@/i18n/language-provider";

export default function ContactSection() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.contact.fillError);
      setNote("");
      return;
    }
    setError("");
    // Store the lead for the admin panel (fire-and-forget; the mailto
    // flow below is never blocked by this).
    try {
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          contact: email.trim(),
          message: message.trim(),
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
    const subject = encodeURIComponent("Portfolio contact from " + name.trim());
    const body = encodeURIComponent(
      "Hi Tuan,\n\n" + message.trim() + "\n\n- " + name.trim() + " (" + email.trim() + ")"
    );
    window.location.href =
      "mailto:" + DATA.contact.email + "?subject=" + subject + "&body=" + body;
    setNote(t.contact.note);
  };

  const inputClass =
    "w-full rounded-lg border bg-background px-3 py-2.5 text-base sm:text-sm shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div id="contact" className="border rounded-xl p-6 sm:p-10 relative scroll-mt-6">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">{t.contact.badge}</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
        <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
      <div className="relative flex flex-col items-center gap-5 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          {t.contact.title}
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          {t.contact.intro}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={"mailto:" + DATA.contact.email}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            <Mail className="size-4" />
            {DATA.contact.email}
          </a>
          <Link
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
          >
            <Icons.linkedin className="size-4" />
            LinkedIn
          </Link>
          <Link
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
          >
            <Icons.github className="size-4" />
            GitHub
          </Link>
          <a
            href="/cv.pdf"
            download
            className="inline-flex h-11 items-center gap-2 rounded-full border bg-background px-5 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
          >
            <Download className="size-4" />
            {t.contact.downloadCv}
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg text-left flex flex-col gap-3 pt-2"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contact.namePh}
              aria-label={t.contact.namePh}
              className={inputClass}
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.contact.emailPh}
              aria-label={t.contact.emailPh}
              type="email"
              className={inputClass}
            />
          </div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.contact.messagePh}
            aria-label={t.contact.messagePh}
            rows={4}
            className={inputClass}
          />
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            <Send className="size-4" />
            {t.contact.send}
          </button>
          {note && <p className="text-sm text-emerald-600 dark:text-emerald-400">{note}</p>}
        </form>
      </div>
    </div>
  );
}
