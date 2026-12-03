"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { useLanguage } from "@/i18n/language-provider";

const BLUR_FADE_DELAY = 0.04;

/** "What I Do" services, restored from the previous version of this site. */
export default function ServicesSection() {
  const { lang, t } = useLanguage();
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <BlurFade delay={BLUR_FADE_DELAY * 5}>
        <h2 className="text-xl font-bold">{t.sections.whatIDo}</h2>
      </BlurFade>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DATA.services.map((service, i) => (
          <BlurFade
            key={service.title}
            delay={BLUR_FADE_DELAY * 6 + i * 0.05}
            className="h-full"
          >
            <div className="group flex h-full flex-col gap-2 rounded-xl border border-border bg-card/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:ring-2 hover:ring-muted">
              <service.icon className="size-6 text-primary" />
              <h3 className="font-semibold leading-snug">
                {lang === "vi" ? service.titleVi : service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lang === "vi" ? service.descriptionVi : service.description}
              </p>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
