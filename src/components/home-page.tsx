/* eslint-disable @next/next/no-img-element */
"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import type { DbProject } from "@/lib/db";
import { useLanguage } from "@/i18n/language-provider";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import ServicesSection from "@/components/section/services-section";
import SkillsMarquee from "@/components/section/skills-marquee";
import ShowcaseVisual from "@/components/section/showcase-visual";
import { SplitText } from "@/components/fx/split-text";
import { CountUp } from "@/components/fx/count-up";
import { ArrowDown, ArrowUpRight, Download, FileText } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export default function HomePage({ projects }: { projects: DbProject[] }) {
  const { lang, t } = useLanguage();
  const description = lang === "vi" ? DATA.descriptionVi : DATA.description;
  const summary = lang === "vi" ? DATA.summaryVi : DATA.summary;

  return (
    <main className="min-h-dvh flex flex-col gap-14 relative text-[15px] md:text-base">
      <section id="hero" className="relative left-1/2 w-screen max-w-none -translate-x-1/2">
        {/* Ambient background: full-bleed aurora blobs + flickering grid spanning the whole viewport width (calmer on touch devices via CSS) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-16 h-[420px] overflow-hidden"
        >
          <div className="absolute -top-24 left-[16%] size-72 rounded-full bg-emerald-400/25 blur-3xl animate-aurora" />
          <div className="absolute top-0 right-[12%] size-80 rounded-full bg-sky-400/20 blur-3xl animate-aurora [animation-delay:-6s]" />
          <div className="absolute top-24 left-[44%] size-56 rounded-full bg-fuchsia-400/15 blur-3xl animate-aurora [animation-delay:-12s]" />
          <FlickeringGrid
            className="absolute inset-0 z-0 [mask-image:radial-gradient(640px_circle_at_center,white,transparent)]"
            squareSize={4}
            gridGap={6}
            color="#6B7280"
            maxOpacity={0.4}
            flickerChance={0.1}
          />
        </div>

        <div className="relative mx-auto w-full max-w-2xl md:max-w-5xl xl:max-w-6xl px-4 sm:px-6 space-y-8">
          <div className="gap-4 gap-y-6 flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1 md:max-w-[62%]">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="relative flex size-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full size-2 bg-emerald-500" />
                  </span>
                  {t.hero.available}
                </span>
              </BlurFade>
              <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl lg:text-6xl">
                <SplitText text={`${t.hero.greeting} ${DATA.name}`} />
              </h1>
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <p className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl">
                  {description}
                </p>
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 3}>
                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap pt-1">
                  <Link
                    href="#projects"
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                  >
                    {t.hero.viewWork}
                    <ArrowDown className="size-4" />
                  </Link>
                  <Link
                    href="/blog"
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border bg-background px-6 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <FileText className="size-4" />
                    {t.hero.readBlog}
                  </Link>
                  <a
                    href="/cv.pdf"
                    download
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border bg-background px-6 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    <Download className="size-4" />
                    {t.hero.downloadCv}
                  </a>
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 shrink-0">
              <div className="relative mx-auto size-32 md:size-44 lg:size-52">
                <div className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,#34d399,#38bdf8,#e879f9,#34d399)] animate-spin-slow opacity-80 blur-[2px]" />
                <Avatar className="relative size-full border-4 border-background rounded-full shadow-2xl">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} className="object-cover" />
                  <AvatarFallback className="text-3xl">{DATA.initials}</AvatarFallback>
                </Avatar>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {DATA.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-card/60 backdrop-blur px-4 py-4 text-center md:text-left"
                >
                  <dd className="text-2xl md:text-3xl font-bold tracking-tight">
                    <CountUp value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className="text-xs md:text-sm text-muted-foreground mt-1">
                    {lang === "vi" ? stat.labelVi : stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </BlurFade>
        </div>
      </section>

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">{t.sections.about}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>

      <ServicesSection />

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">{t.sections.work}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      {DATA.education.length > 0 && (
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">{t.sections.education}</h2>
          </BlurFade>
          <div className="flex flex-col gap-y-4">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 group"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-x-2">
                      <h3 className="font-semibold leading-none text-base md:text-lg group-hover:underline underline-offset-4">
                        {education.school}
                      </h3>
                      <ArrowUpRight className="size-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="font-sans text-sm text-muted-foreground mt-1">
                      {education.degree}
                    </p>
                  </div>
                  <div className="text-xs tabular-nums text-muted-foreground text-right shrink-0">
                    {education.start} - {education.end}
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      )}

      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">{t.sections.skills}</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 10}>
            <SkillsMarquee />
          </BlurFade>
        </div>
      </section>

      <ProjectsSection projects={projects} />
      <ShowcaseVisual />
      <ContactSection />
    </main>
  );
}
