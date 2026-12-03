"use client";

import { useLanguage } from "@/i18n/language-provider";
import type { Lang } from "@/i18n/dict";
import { cn } from "@/lib/utils";

/** Compact EN | VI switch rendered inside the dock, next to the theme toggle. */
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const options: Lang[] = ["en", "vi"];
  return (
    <div className="flex items-center gap-0.5 px-1" role="group" aria-label="Language">
      {options.map((option, i) => (
        <span key={option} className="flex items-center gap-0.5">
          {i > 0 && <span className="text-muted-foreground/60 text-xs">|</span>}
          <button
            type="button"
            onClick={() => setLang(option)}
            aria-pressed={lang === option}
            className={cn(
              "cursor-pointer rounded-md px-1.5 py-1 text-xs font-semibold uppercase transition-colors",
              lang === option
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {option}
          </button>
        </span>
      ))}
    </div>
  );
}
