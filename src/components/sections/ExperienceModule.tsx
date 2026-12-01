import { experiences } from "@/data/profile";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { StatusPill } from "@/components/ui/StatusPill";

export function ExperienceModule() {
  return (
    <SectionFrame
      description="Where I have worked and what I built there."
      eyebrow="module.experience"
      id="experience"
      title="Experience dashboard."
    >
      <div className="space-y-10">
        {experiences.map((experience) => (
          <GlassCard className="p-6" data-animate key={experience.company}>
            <StatusPill status={`status: ${experience.status}`} />
            <h3 className="mt-5 text-3xl font-semibold">
              {experience.company}
            </h3>
            <p className="mt-2 text-null-muted">
              {experience.role} | {experience.location} | {experience.duration}
            </p>
            <p className="mt-5 font-mono text-sm text-null-amber">
              mode: {experience.mode}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {experience.pipeline.map((step, index) => (
                <span
                  className="rounded-md border border-null-border bg-black/35 px-3 py-2 font-mono text-xs text-null-muted"
                  key={step}
                >
                  {index > 0 ? "-> " : ""}
                  {step}
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-3 text-sm leading-6 text-null-muted">
              {experience.details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionFrame>
  );
}
