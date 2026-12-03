"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  Database,
  FileSearch,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { CHAT_PROFILE } from "@/data/chat-knowledge";
import { dict } from "@/i18n/dict";
import { useLanguage } from "@/i18n/language-provider";
import {
  answerQuestion,
  detectVietnamese,
  isFreelanceIntent,
  matchJD,
  type ChatLink,
} from "@/lib/chat-match";
import { cn } from "@/lib/utils";

interface Msg {
  role: "bot" | "user";
  text: string;
  links?: ChatLink[];
}

const LEAD_QUESTIONS: Record<"en" | "vi", string[]> = {
  en: [
    "First - what kind of product do you want to build? (e.g. business website, web app, mobile app, management system)",
    "What is your expected budget range?",
    "What is your timeline? (start date, deadline)",
    "Finally, how can Tuan reach you? (email, phone, or LinkedIn)",
  ],
  vi: [
    "Trước tiên - bạn muốn xây dựng sản phẩm gì? (ví dụ: website doanh nghiệp, web app, ứng dụng di động, hệ thống quản lý)",
    "Ngân sách dự kiến của bạn khoảng bao nhiêu?",
    "Timeline của bạn thế nào? (ngày bắt đầu, hạn chót)",
    "Cuối cùng, Tuấn có thể liên hệ với bạn qua đâu? (email, số điện thoại, hoặc LinkedIn)",
  ],
};

const LEAD_LABELS: Record<"en" | "vi", string[]> = {
  en: ["Product", "Budget", "Timeline", "Contact"],
  vi: ["Sản phẩm", "Ngân sách", "Timeline", "Liên hệ"],
};

export default function ChatWidget() {
  const { lang: siteLang, t } = useLanguage();
  const tc = t.chat;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"idle" | "lead" | "jd">("idle");
  const [lang, setLang] = useState<"en" | "vi">("en");
  const [leadStep, setLeadStep] = useState(0);
  const [leadAnswers, setLeadAnswers] = useState<string[]>([]);
  const [jdText, setJdText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open, mode]);

  const add = (m: Msg) => setMsgs((prev) => [...prev, m]);
  const bot = (text: string, links?: ChatLink[]) =>
    add({ role: "bot", text, links });

  const startLead = (vi: boolean) => {
    const l = vi ? "vi" : "en";
    setLang(l);
    setMode("lead");
    setLeadStep(0);
    setLeadAnswers([]);
    bot(dict[l].chat.leadIntro);
    bot(LEAD_QUESTIONS[l][0]);
  };

  const finishLead = (answers: string[]) => {
    const labels = LEAD_LABELS[lang];
    const summary = answers
      .map((a, i) => labels[i] + ": " + a)
      .join("\n");
    const href =
      "mailto:" +
      CHAT_PROFILE.email +
      "?subject=" +
      encodeURIComponent("Freelance project brief") +
      "&body=" +
      encodeURIComponent(summary);
    // Store the brief as a lead for the admin panel (fire-and-forget).
    try {
      fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "freelance",
          name: "",
          contact: answers[3] || "",
          message: summary,
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
    bot(
      dict[lang].chat.leadDone + "\n" + summary,
      [
        {
          label: dict[lang].chat.sendBrief,
          href,
        },
        { label: "LinkedIn", href: CHAT_PROFILE.linkedin },
      ]
    );
    setMode("idle");
  };

  const handleLeadAnswer = (text: string) => {
    const answers = [...leadAnswers, text];
    if (leadStep < LEAD_QUESTIONS[lang].length - 1) {
      setLeadAnswers(answers);
      setLeadStep(leadStep + 1);
      bot(LEAD_QUESTIONS[lang][leadStep + 1]);
    } else {
      finishLead(answers);
    }
  };

  const analyzeJD = () => {
    if (jdText.trim().length < 30) {
      bot(tc.jdTooShort);
      return;
    }
    const r = matchJD(jdText);
    if (r.recognized === 0) {
      bot(tc.jdNoSkills);
      setMode("idle");
      return;
    }
    const lines = [
      tc.matchLabel +
        ": " +
        r.percent +
        "% (" +
        r.matched.length +
        " " +
        tc.matchNote.replace("{recognized}", String(r.recognized)) +
        ").",
      tc.matchedLabel + ": " + (r.matched.join(", ") || tc.noneLabel),
      tc.missingLabel + ": " + (r.missing.join(", ") || tc.missingNoneLabel),
    ];
    if (r.projects.length > 0) {
      lines.push(
        tc.relevantLabel + ": " + r.projects.map((p) => p.name).join(", ")
      );
    }
    bot(lines.join("\n"), [
      ...r.projects.map((p) => ({ label: p.name, href: p.href })),
      { label: tc.emailTuan, href: "mailto:" + CHAT_PROFILE.email },
    ]);
    setMode("idle");
    setJdText("");
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    add({ role: "user", text });
    setInput("");
    if (mode === "lead") {
      handleLeadAnswer(text);
      return;
    }
    if (mode === "jd") {
      bot(tc.jdHint);
      return;
    }
    if (isFreelanceIntent(text)) {
      startLead(detectVietnamese(text));
      return;
    }
    const a = answerQuestion(text);
    bot(a.text, a.links);
  };

  const onChip = (id: string, label: string) => {
    add({ role: "user", text: label });
    if (id === "skills") {
      const a = answerQuestion("What are Tuan's strongest skills?");
      bot(a.text, a.links);
    } else if (id === "dotnet") {
      const a = answerQuestion("Show me a project with .NET and SQL Server");
      bot(a.text, a.links);
    } else if (id === "freelance") {
      startLead(siteLang === "vi");
    } else if (id === "jd") {
      setMode("jd");
      bot(tc.jdIntro);
    }
  };

  const chips = [
    { id: "skills", label: tc.chips.skills, icon: Sparkles },
    { id: "dotnet", label: tc.chips.dotnet, icon: Database },
    { id: "freelance", label: tc.chips.freelance, icon: Briefcase },
    { id: "jd", label: tc.chips.jd, icon: FileSearch },
  ];

  const renderLink = (link: ChatLink, i: number) => {
    const cls =
      "inline-flex items-center rounded-full border bg-background px-2.5 py-1 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4";
    if (link.href.startsWith("/") || link.href.startsWith("#")) {
      return (
        <Link key={i} href={link.href} className={cls} onClick={() => setOpen(false)}>
          {link.label}
        </Link>
      );
    }
    return (
      <a key={i} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
        {link.label}
      </a>
    );
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          aria-label={tc.openLabel}
          onClick={() => {
            setMounted(true);
            setOpen(true);
            setMsgs((prev) =>
              prev.length === 0 ? [{ role: "bot", text: tc.greeting }] : prev
            );
          }}
          className="fixed bottom-24 right-4 sm:right-6 md:bottom-6 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="size-5" />
          {tc.askMe}
        </button>
      )}
      {mounted && (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-background pb-[env(safe-area-inset-bottom)] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-3rem)] sm:w-[380px] sm:rounded-2xl sm:border sm:shadow-2xl"
              role="dialog"
              aria-label={tc.dialogLabel}
            >
              <div className="flex items-center gap-3 border-b px-4 py-3">
                <span className="relative flex size-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold leading-tight">{tc.title}</p>
                  <p className="text-xs text-muted-foreground leading-tight">
                    {tc.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={tc.closeLabel}
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={cn(
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "ml-auto bg-primary text-primary-foreground"
                        : "mr-auto bg-muted"
                    )}
                  >
                    <p className="whitespace-pre-line">{m.text}</p>
                    {m.links && m.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {m.links.map((l, j) => renderLink(l, j))}
                      </div>
                    )}
                  </div>
                ))}
                {msgs.length === 1 && mode === "idle" && (
                  <div className="flex flex-col gap-2 pt-1">
                    {chips.map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        onClick={() => onChip(chip.id, chip.label)}
                        className="inline-flex items-center gap-2 rounded-full border bg-background px-3.5 py-2 text-left text-sm shadow-sm transition-colors hover:bg-accent"
                      >
                        <chip.icon className="size-4 shrink-0 text-muted-foreground" />
                        {chip.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {mode === "jd" && (
                <div className="border-t p-3 flex flex-col gap-2">
                  <textarea
                    value={jdText}
                    onChange={(e) => setJdText(e.target.value)}
                    placeholder={tc.jdPlaceholder}
                    aria-label={tc.jdLabel}
                    rows={6}
                    className="w-full rounded-lg border bg-background px-3 py-2.5 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={analyzeJD}
                      className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    >
                      <FileSearch className="size-4" />
                      {tc.analyze}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("idle")}
                      className="inline-flex h-10 items-center justify-center rounded-full border bg-background px-4 text-sm font-medium shadow-sm transition-colors hover:bg-accent"
                    >
                      {tc.cancel}
                    </button>
                  </div>
                </div>
              )}
              <form onSubmit={handleSend} className="flex items-center gap-2 border-t p-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={tc.placeholder}
                  aria-label={tc.inputLabel}
                  className="h-11 flex-1 rounded-full border bg-background px-4 text-sm shadow-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  type="submit"
                  aria-label={tc.sendLabel}
                  className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow transition-colors hover:bg-primary/90"
                >
                  <Send className="size-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
