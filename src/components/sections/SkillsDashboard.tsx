import { profile, skillGroups } from "@/data/profile";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionFrame } from "@/components/layout/SectionFrame";
import type { Contributions } from "@/lib/github";

const levelColors = [
  "bg-white/[0.07]",
  "bg-null-amber/30",
  "bg-null-amber/50",
  "bg-null-amber/75",
  "bg-null-amber"
];

const linkClass =
  "font-mono text-xs text-null-muted underline underline-offset-4 transition hover:text-null-amber";

function ContributionChart({ days, total }: Contributions) {
  // Cells fill top-to-bottom, so only the first one needs its weekday offset.
  const firstRow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay() + 1;

  return (
    // row-reverse makes narrow screens start scrolled to the latest weeks.
    <div className="mt-4 flex flex-row-reverse overflow-x-auto pb-2">
      <div
        aria-label={`${total} GitHub contributions in the last year`}
        className="grid w-full min-w-[640px] shrink-0 grid-flow-col grid-rows-7 gap-[3px] [grid-auto-columns:minmax(0,1fr)]"
        data-testid="contribution-chart"
        role="img"
      >
        {days.map((day, index) => (
          <span
            className={`aspect-square rounded-[2px] ${levelColors[day.level]}`}
            key={day.date}
            style={index === 0 ? { gridRowStart: firstRow } : undefined}
            title={day.date}
          />
        ))}
      </div>
    </div>
  );
}

export function SkillsDashboard({ contributions }: { contributions: Contributions | null }) {
  return (
    <SectionFrame
      description="Skills are treated as powered modules with evidence attached, not a loose keyword wall."
      eyebrow="core.modules"
      id="core"
      title="NullFrame Core system dashboard."
    >
      <GlassCard className="!bg-null-card/95" data-animate>
        <dl className="divide-y divide-null-border">
          {skillGroups.map((group) => (
            <div
              className="grid gap-2 py-4 first:pt-0 last:pb-0 md:grid-cols-[11rem_1fr_16rem] md:gap-6"
              key={group.name}
            >
              <dt className="font-mono text-xs uppercase tracking-[0.16em] text-null-amber">
                {group.name}
              </dt>
              <dd className="text-sm leading-6 text-null-text">{group.skills.join(" · ")}</dd>
              <dd className="font-mono text-xs leading-6 text-null-muted">
                {group.usedIn ? (
                  `Used in ${group.usedIn.join(", ")}`
                ) : (
                  <a className={linkClass} href={profile.leetcode} rel="noreferrer" target="_blank">
                    300+ DSA problems solved
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </GlassCard>

      <GlassCard className="mt-5 !bg-null-card/95" data-animate>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-null-amber">
            github.activity
            {contributions ? ` | ${contributions.total} contributions in the last year` : null}
          </p>
          <a className={linkClass} href={profile.github} rel="noreferrer" target="_blank">
            View on GitHub
          </a>
        </div>
        {contributions ? <ContributionChart {...contributions} /> : null}
      </GlassCard>
    </SectionFrame>
  );
}
