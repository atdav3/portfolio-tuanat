"use client";

import { useLanguage } from "@/i18n/language-provider";
import type { Dict } from "@/i18n/dict";

type DictPath =
  | "blog.posts"
  | "blog.subtitle"
  | "blog.page"
  | "blog.of"
  | "blog.previous"
  | "blog.next"
  | "blog.empty"
  | "blog.backToBlog";

function resolve(t: Dict, path: DictPath): string {
  const [section, key] = path.split(".") as ["blog", string];
  const value = (t[section] as unknown as Record<string, string>)[key];
  return value ?? path;
}

/** Renders one dictionary string - lets server-rendered blog pages react to the UI language. */
export function Tx({ k }: { k: DictPath }) {
  const { t } = useLanguage();
  return <>{resolve(t, k)}</>;
}

/**
 * On blog pages in Vietnamese mode, shows the note that post content is
 * currently available in English only. Renders nothing in EN mode.
 */
export function BlogLangNote() {
  const { lang, t } = useLanguage();
  if (lang !== "vi" || !t.blog.viNote) return null;
  return (
    <p className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-amber-700 dark:text-amber-300">
      {t.blog.viNote}
    </p>
  );
}
