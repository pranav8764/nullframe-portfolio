"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { LinkButton } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionFrame } from "@/components/layout/SectionFrame";
import { TerminalText } from "@/components/ui/TerminalText";

export function ContactSection() {
  const [a11yOpen, setA11yOpen] = useState(false);

  return (
    <SectionFrame
      className="pb-32"
      description="Building backend-heavy products, AI workflows, and systems that survive production."
      eyebrow="connect.terminal"
      id="contact"
      title="connect --with pranav"
    >
      <GlassCard className="p-6" data-animate>
        <TerminalText
          lines={[
            "status: available_for_backend_internships",
            "mode: building_systems",
            "noise: filtered",
            "If the architecture held your attention, the engineer is available."
          ]}
          caret
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href={`mailto:${profile.email}`} variant="primary">
            Email <Mail size={15} />
          </LinkButton>
          <LinkButton href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            Phone <Phone size={15} />
          </LinkButton>
          <LinkButton href={profile.github} rel="noreferrer" target="_blank">
            GitHub <Github size={15} />
          </LinkButton>
          {profile.linkedin ? (
            <LinkButton href={profile.linkedin} rel="noreferrer" target="_blank">
              LinkedIn <Linkedin size={15} />
            </LinkButton>
          ) : null}
          {profile.leetcode ? (
            <LinkButton href={profile.leetcode} rel="noreferrer" target="_blank">
              LeetCode
            </LinkButton>
          ) : null}
        </div>
      </GlassCard>

      <div className="mt-16 text-center">
        <p className="text-xs text-null-muted/60">
          Built with accessibility in mind. Respects reduced motion, high contrast needs, and screen reader navigation.{" "}
          <button
            aria-expanded={a11yOpen}
            className="underline hover:text-null-amber"
            type="button"
            onClick={() => setA11yOpen((prev) => !prev)}
          >
            {a11yOpen ? "Hide" : "View"} Accessibility Statement
          </button>
        </p>
        {a11yOpen ? (
          <div className="mx-auto mt-4 max-w-2xl rounded-lg border border-null-border bg-black/40 p-4 text-left text-xs leading-relaxed text-null-muted backdrop-blur-sm">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-null-amber mb-3">
              accessibility.statement
            </p>
            <p>NullFrame Systems is committed to inclusive design.</p>
            <ul className="mt-2 list-disc space-y-1 pl-4">
              <li>A 2D blueprint fallback renders automatically when WebGL is unavailable or reduced motion is preferred.</li>
              <li>AA-level contrast ratios are maintained for all text on the dark theme.</li>
              <li>Animations, transitions, and scroll behaviors are disabled under <code>prefers-reduced-motion</code>.</li>
              <li>Modals use <code>role=&quot;dialog&quot;</code>, <code>aria-modal</code>, keyboard dismiss, and scroll locking.</li>
              <li>Section labels, landmark regions, and <code>aria-label</code> attributes support screen reader navigation.</li>
              <li>High contrast preferences are respected via <code>prefers-contrast</code> media query.</li>
            </ul>
          </div>
        ) : null}
      </div>
    </SectionFrame>
  );
}
