import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

function SkillChip({
  name,
  Icon,
  className,
}: {
  name: string;
  Icon: (typeof DATA.skills)[number]["icon"];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border bg-background border-border ring-2 ring-border/20 rounded-xl h-10 w-fit px-4 flex items-center gap-2 shrink-0",
        className
      )}
    >
      {Icon && <Icon className="size-5 rounded overflow-hidden object-contain" />}
      <span className="text-foreground text-sm font-medium whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

/**
 * Skills section with two device forms:
 * - Desktop (md+): two marquee rows scrolling in opposite directions.
 * - Mobile (<md): a static 3-column grid, no motion.
 */
export default function SkillsMarquee() {
  const skills = DATA.skills;
  const rowA = skills.slice(0, Math.ceil(skills.length / 2));
  const rowB = skills.slice(Math.ceil(skills.length / 2));

  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      {/* The single "Skills" heading lives in home-page.tsx - do not add another one here. */}

      {/* Mobile form: static 3-column grid */}
      <div className="grid grid-cols-3 gap-2 md:hidden">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="border bg-background border-border rounded-xl px-2 py-2.5 flex flex-col items-center gap-1.5 text-center"
          >
            {skill.icon && (
              <skill.icon className="size-6 rounded overflow-hidden object-contain" />
            )}
            <span className="text-foreground text-xs font-medium leading-tight">
              {skill.name}
            </span>
          </div>
        ))}
      </div>

      {/* Desktop form: dual-direction marquee */}
      <div className="relative hidden md:flex flex-col gap-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-3 animate-marquee hover:[animation-play-state:paused]">
          {[...rowA, ...rowA].map((skill, i) => (
            <SkillChip
              key={`a-${skill.name}-${i}`}
              name={skill.name}
              Icon={skill.icon}
            />
          ))}
        </div>
        <div className="flex w-max gap-3 animate-marquee-reverse hover:[animation-play-state:paused]">
          {[...rowB, ...rowB].map((skill, i) => (
            <SkillChip
              key={`b-${skill.name}-${i}`}
              name={skill.name}
              Icon={skill.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
