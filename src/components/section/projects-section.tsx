"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import type { DbProject } from "@/lib/db";
import { useLanguage } from "@/i18n/language-provider";
import { cn } from "@/lib/utils";
import { useRef, useState } from "react";

const BLUR_FADE_DELAY = 0.04;

function CardFor({ project }: { project: DbProject }) {
  const { lang } = useLanguage();
  return (
    <ProjectCard
      href={project.href}
      title={project.title}
      description={lang === "vi" ? project.description.vi : project.description.en}
      dates={project.dates}
      tags={project.technologies}
      image={project.image}
      video={project.video}
      links={project.links}
      relatedBlogs={project.relatedBlogs}
    />
  );
}

export default function ProjectsSection({ projects }: { projects: DbProject[] }) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / (el.clientWidth * 0.86));
    setActive(Math.max(0, Math.min(projects.length - 1, idx)));
  };

  const scrollTo = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth * 0.86, behavior: "smooth" });
  };

  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">{t.sections.projectsBadge}</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              {t.sections.projectsTitle}
            </h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {t.sections.projectsSubtitle}
            </p>
          </div>
        </div>

        {/* Mobile form: horizontal scroll-snap carousel with position dots */}
        <div className="md:hidden">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:-mx-6 sm:px-6 scrollbar-hide"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="min-w-[86%] snap-center h-auto"
              >
                <CardFor project={project} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            {projects.map((project, i) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Go to project ${i + 1}: ${project.title}`}
                onClick={() => scrollTo(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  active === i
                    ? "w-6 bg-primary"
                    : "w-2 bg-muted-foreground/40"
                )}
              />
            ))}
          </div>
        </div>

        {/* Desktop form: two-column grid */}
        <div className="hidden md:grid grid-cols-2 gap-3 max-w-[800px] lg:max-w-none mx-auto auto-rows-fr w-full">
          {projects.map((project, id) => (
            <BlurFade
              key={project.id}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              className="h-full"
            >
              <CardFor project={project} />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
