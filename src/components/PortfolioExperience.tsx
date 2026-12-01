"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Layers3, MapPin, Pause, Play, RotateCcw } from "lucide-react";
import { capabilities, featuredProjects, otherProjects, valleyEntries, valleyProfile as profile, workExperience, type ValleyEntry } from "@/data/valley";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { CaseStudyDialog } from "./valley/CaseStudyDialog";

const ValleyScene = dynamic(() => import("./valley/ValleyScene"), {
  ssr: false,
  loading: () => <div className="city-loading"><span className="city-loading-mark">PR</span>Opening the valley…</div>
});

const projectFlows: Record<string, string[]> = {
  "supply-chain": ["Documents", "Retrieval", "Cited answers"],
  opspilot: ["Incident", "Sandbox", "Reviewed fix"],
  visync: ["Draw", "Sync", "Snapshot"],
  sentinelapi: ["API traffic", "Inspect", "Threat report"]
};

function ProjectCard({ entry, index, onOpen }: { entry: ValleyEntry; index: number; onOpen: (entry: ValleyEntry) => void }) {
  return <article className="v-project-card" data-testid={`project-card-${entry.id}`}>
    <div className="project-illustration" style={{"--project-color":entry.color} as React.CSSProperties} aria-hidden="true">
      <span className="project-number">0{index + 1}</span>
      <div className={`project-flow project-flow-${entry.id}`}>
        {(projectFlows[entry.id] ?? []).map((step,i) => <div key={step} className="flow-step"><span className="flow-symbol">{["01","02","03"][i]}</span><span>{step}</span>{i < 2 && <ArrowRight size={18} className="flow-arrow" />}</div>)}
      </div>
      <span className="illustration-caption">{entry.category}</span>
    </div>
    <div className="project-card-body">
      <div className="project-card-title"><h3>{entry.name}</h3><button type="button" className="v-icon-button" aria-label={`Read ${entry.name} case study`} onClick={() => onOpen(entry)}><ArrowUpRight size={22} /></button></div>
      <p>{entry.description}</p>
      <div className="project-stat"><strong>{entry.metrics[0].value}</strong><span>{entry.metrics[0].label}</span></div>
      <div className="project-card-bottom"><div className="v-tags">{entry.stack.slice(0,3).map(s => <span key={s}>{s}</span>)}</div><button type="button" onClick={() => onOpen(entry)} className="v-text-button" data-testid={`open-project-${entry.id}`}>Case study <ArrowRight size={15} /></button></div>
    </div>
  </article>;
}

export function PortfolioExperience() {
  const [selected, setSelected] = useState<ValleyEntry | null>(null);
  const [paused, setPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [sceneActive, setSceneActive] = useState(true);
  const [directory, setDirectory] = useState(false);
  const cityRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const close = useCallback(() => setSelected(null), []);
  useEffect(() => {
    const target = cityRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setSceneActive(entry.isIntersecting), {rootMargin:"100px"});
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return <div className="valley-site">
    <a href="#projects" className="v-skip">Skip to projects</a>
    <header className="v-header">
      <a className="v-brand" href="#home" aria-label="Pranav Singh Rajoria home"><span className="v-monogram">pr<span>.</span></span><span>Pranav Singh Rajoria<small>Backend & applied AI engineer</small></span></a>
      <nav className="v-nav" aria-label="Main navigation"><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact <ArrowUpRight size={13} /></a></nav>
      <a href={profile.resume} target="_blank" rel="noreferrer" className="v-resume-link">Résumé <ArrowUpRight size={15} /></a>
    </header>

    <main>
      <section className="v-hero v-container" id="home">
        <div className="v-hero-top"><span className="v-eyebrow"><span className="v-live-dot" /> Building at CareerSchools · Studying at IIITM Gwalior</span><span className="v-edition">PORTFOLIO / 2026</span></div>
        <div className="v-hero-copy"><h1>A little valley.<br />A lot of <em>engineering.</em></h1><div className="v-hero-intro"><p>I’m Pranav. I build the systems behind the product—from realtime collaboration to AI that works with evidence.</p><div className="v-hero-actions"><a className="v-button v-button-dark" href="#projects">Explore my work <ArrowDown size={16} /></a><a className="v-text-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div></div></div>
      </section>

      <section className="v-city-section v-container" id="city" aria-labelledby="city-title">
        <div className="city-toolbar"><div><h2 id="city-title"><MapPin size={15} /> Pranav’s Valley</h2><span>8 projects. 3 teams. One growing neighbourhood.</span></div><nav className="city-switch" aria-label="Choose a city"><a href="/#city" aria-current="page">The Valley <span>NEW</span></a><a href="/classic">Original city <ArrowUpRight size={12} /></a></nav></div>
        <div className="city-stage" ref={cityRef}>
          <div className="city-coordinate" aria-hidden="true">A SMALL WORLD OF THINGS I’VE BUILT<span>EST. 2024 — STILL GROWING</span></div>
          <ValleyScene onOpen={setSelected} reducedMotion={reducedMotion} paused={paused} active={sceneActive && !selected} resetKey={resetKey} />
          <div className="city-legend"><span><i style={{background:"#e7754a"}} /> Projects</span><span><i style={{background:"#416ca8"}} /> Places I’ve worked</span></div>
          <div className="city-controls"><button type="button" onClick={() => setResetKey(k => k + 1)} aria-label="Reset city view" title="Reset view"><RotateCcw size={16} /></button><button type="button" onClick={() => setPaused(v => !v)} aria-label={paused ? "Play city animation" : "Pause city animation"} aria-pressed={paused} disabled={reducedMotion} title={reducedMotion ? "Motion reduced by your system setting" : paused ? "Play" : "Pause"}>{paused || reducedMotion ? <Play size={16} /> : <Pause size={16} />}</button></div>
        </div>
        <div className="city-caption"><p><span className="city-desktop-hint">Drag to look around. </span>Select a building to explore its story.</p><button className="v-text-button" type="button" aria-expanded={directory} aria-controls="city-directory" onClick={() => setDirectory(v => !v)}><Layers3 size={15} /> {directory ? "Close directory" : "Building directory"}<span>{directory ? "−" : "+"}</span></button></div>
        <div id="city-directory" hidden={!directory} className="city-directory">{valleyEntries.map(entry => <button key={entry.id} type="button" onClick={() => setSelected(entry)} data-testid={`landmark-${entry.id}`}><span className="directory-dot" style={{background:entry.color}} /><span>{entry.name}<small>{entry.kind === "experience" ? "Work experience" : entry.category}</small></span><ArrowUpRight size={16} /></button>)}</div>
      </section>

      <section className="v-work v-container v-section" id="projects">
        <div className="v-section-heading"><div><span className="v-eyebrow">01 / Selected work</span><h2>Built to solve<br /><span>something real.</span></h2></div><p>A closer look at the decisions behind four projects: what needed fixing, how I built it, and what I learned.</p></div>
        <div className="v-project-grid">{featuredProjects.map((entry,i) => <ProjectCard key={entry.id} entry={entry} index={i} onOpen={setSelected} />)}</div>
        <details className="v-more-projects"><summary><span>More from the neighbourhood <small>4 more projects · ML, wellness, career tools & Android</small></span><span className="details-plus">+</span></summary><div>{otherProjects.map(entry => <button key={entry.id} type="button" onClick={() => setSelected(entry)} data-testid={`more-project-${entry.id}`}><span className="more-project-icon" style={{color:entry.color}}>↗</span><span><strong>{entry.name}</strong><small>{entry.description}</small></span><ArrowUpRight size={20} /></button>)}</div></details>
      </section>

      <section className="v-experience-section" id="experience"><div className="v-container v-section">
        <div className="v-section-heading"><div><span className="v-eyebrow">02 / Experience</span><h2>Real teams.<br /><span>Real constraints.</span></h2></div><p>Three internships across learning platforms, healthcare AI, and job infrastructure.</p></div>
        <div className="v-timeline">{workExperience.map((entry,i) => <article key={entry.id}>
          <div className="timeline-date"><span>{entry.dates}</span>{i === 0 && <small><span className="v-live-dot" /> CURRENT</small>}<span className="timeline-dot" /></div>
          <div className="timeline-content"><h3>{entry.name}</h3><p className="timeline-role">{entry.role} <span>· Remote</span></p><p>{entry.description}</p><div className="timeline-metrics">{entry.metrics.map(m => <span key={m.label}><strong>{m.value}</strong> {m.label}</span>)}</div><button type="button" className="v-text-button" onClick={() => setSelected(entry)} data-testid={`experience-${entry.id}`}>What I worked on <ArrowUpRight size={15} /></button></div>
        </article>)}</div>
      </div></section>

      <section className="v-container v-section" id="about">
        <div className="v-section-heading"><div><span className="v-eyebrow">03 / The engineer behind the city</span><h2>Curious by default.<br /><span>Careful by design.</span></h2></div><p>I’m an Electrical and Electronics Engineering student at IIITM Gwalior, working across backend systems and applied AI.</p></div>
        <div className="v-capabilities">{capabilities.map((c,i) => <article key={c.name}><span className="capability-index">0{i+1}</span><h3>{c.name}</h3><p>{c.proof}</p><small>{c.tools}</small></article>)}</div>
        <div className="v-about-grid"><article><span className="v-eyebrow">Learning</span><h3>IIITM Gwalior</h3><p>B.Tech · Electrical & Electronics Engineering<br />2024–2028 · CGPA 8.36/10 through semester 4</p><p>300+ DSA problems solved across LeetCode and Codeforces.</p><a href={profile.leetcode} target="_blank" rel="noreferrer" className="v-text-link">LeetCode profile <ArrowUpRight size={15} /></a></article><article><span className="v-eyebrow">Outside the editor</span><h3>Building with people.</h3><p>As Technical Secretary of the Student Activity Council, I led a 20+ member team and organized eight events for 500+ attendees.</p><p>As IEEE Operations Lead, I managed hackathon logistics for 2,000+ registrations and 500+ finalists.</p><div className="v-personal-note">The city is a nod to <em>Silicon Valley</em>—the miniature campuses, the oversized ambition, and the idea that there’s always something new under construction.</div></article></div>
      </section>

      <section className="v-contact" id="contact"><div className="v-container"><span className="v-eyebrow">The next building starts with a conversation.</span><div><h2>Let’s build<br /><em>something useful.</em></h2><a href={`mailto:${profile.email}`} className="v-contact-link" aria-label={`Email ${profile.email}`}><ArrowUpRight size={44} /></a></div><a className="v-email" href={`mailto:${profile.email}`}>{profile.email}</a><div className="v-contact-bottom"><span>Backend · Applied AI · Realtime systems</span><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={profile.resume} target="_blank" rel="noreferrer">Résumé ↗</a></div></div></div></section>
    </main>
    <footer className="v-footer v-container"><span>© 2026 Pranav Singh Rajoria</span><span>City concept inspired by <a href="https://www.titledesignproject.com/silicon-valley-title-sequence-by-yuco/" target="_blank" rel="noreferrer">Silicon Valley’s opening titles ↗</a></span><a href="/classic">Visit the original city ↗</a></footer>
    <CaseStudyDialog entry={selected} onClose={close} />
  </div>;
}
