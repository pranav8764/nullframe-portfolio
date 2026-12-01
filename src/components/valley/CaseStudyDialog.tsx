"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ValleyEntry } from "@/data/valley";

export function CaseStudyDialog({ entry, onClose }: { entry: ValleyEntry | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!entry || !dialog) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      previous?.focus({preventScroll:true});
    };
  }, [entry]);
  return <dialog ref={ref} className="valley-dialog" aria-labelledby="case-title"
    onCancel={e => {e.preventDefault();onClose();}}
    onKeyDown={e => {
      if (e.key !== "Tab") return;
      const controls = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex="0"]'));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
    }}
    onClick={e => {if(e.target === e.currentTarget) onClose();}}>
    {entry && <article data-testid={`case-study-${entry.id}`}>
      <header className="case-header">
        <div><span className="v-eyebrow" style={{color:entry.color}}>{entry.category}</span><h2 id="case-title">{entry.name}</h2></div>
        <button className="v-icon-button" type="button" aria-label="Close case study" onClick={onClose} autoFocus><X size={21} /></button>
      </header>
      {entry.role && <p className="case-role">{entry.role}<span>{entry.dates} · Remote</span></p>}
      <p className="case-lead">{entry.description}</p>
      <div className="case-metrics">{entry.metrics.map(metric => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
      <section><h3>The problem</h3><p>{entry.problem}</p></section>
      <section><h3>{entry.kind === "experience" ? "My contribution" : "How it works"}</h3><p>{entry.solution}</p></section>
      <section><h3>Engineering details</h3><ul>{entry.details.map(detail => <li key={detail}>{detail}</li>)}</ul></section>
      <div className="v-tags">{entry.stack.map(tool => <span key={tool}>{tool}</span>)}</div>
      {entry.limitation && <p className="case-context">{entry.limitation}</p>}
      {entry.github && <footer>
        <a className="v-button v-button-dark" href={entry.github} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17} /></a>
      </footer>}
    </article>}
  </dialog>;
}
