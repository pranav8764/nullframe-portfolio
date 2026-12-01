# Portfolio content and city audit — 1 October 2026

## Result

The default route (`/`) is **Pranav’s Valley**: eight project buildings and three employment landmarks. The previous NullFrame city, its six-project configuration, content, and camera tour remain at `/classic`. Both editions link to each other. The new résumé is served at `/resume.pdf`; the previous download is preserved at `/resume-classic.pdf` for the original edition.

The default page now has one introduction, one interactive city, four featured case studies, four additional projects, a three-role experience timeline, a compact capabilities section, education/leadership, and contact information. Each landmark and corresponding project/experience link opens the same case study.

## Source of truth

- User-supplied `Pranav_Rajoria.pdf`, read in full, including its project links and visual page.
- Public GitHub READMEs inspected on 1 October 2026:
  - [ProjectX / PlantBrainAI](https://github.com/pranav8764/ProjectX/blob/main/README.md)
  - [OpsPilot](https://github.com/pranav8764/OpsPilot/blob/main/README.md)
  - [Visync](https://github.com/pranav8764/Visync/blob/main/README.md)
  - [SentinelAPI](https://github.com/pranav8764/SentinelAPI/blob/main/README.md)
  - [ParkIntel](https://github.com/pranav8764/ParkIntel/blob/main/README.md)
  - [MindBloom](https://github.com/pranav8764/MIndBloom1/blob/main/README.md)
  - [Job Match Analyzer](https://github.com/pranav8764/HireFT-Assignment/blob/main/README.md)
  - [Color Blindness Detection](https://github.com/pranav8764/ColourBlindnessDetection/blob/main/README.md)
- GitHub repository inventory used to distinguish public projects from private employer repositories and forks. Private employer code was not used or published.

Repository documentation supports descriptions of implementation; it is not independent proof of measured performance. Each case study has an explicit source note. Employment metrics are attributed to the résumé.

## Added and corrected

| Area | Change |
| --- | --- |
| Current role | Added CareerSchools, Aug 2026–Present: tenant RLS, endpoint guards, contracts, and CI/test work. |
| Healthcare AI | Added SmileCloud, Jun–Jul 2026: compact SELECT-only Text-to-SQL model and on-device optimization. |
| HireFT | Updated with the résumé's concurrent scraper, two-call generation flow, indexing, and caching results. |
| Supply Chain Copilot | Added as a featured project and warehouse campus. Explicitly identifies PlantBrainAI / ProjectX as the repository name. |
| Color vision | Added a Kotlin/Compose gallery building. Described as an educational screening demo, not a diagnostic or clinical tool. |
| Visync | Uses the latest public README for architecture and résumé-reported room-load results. |
| OpsPilot | Preserves exact-diff human approval, isolated testing, and draft-only PR behavior. |
| SentinelAPI | Uses OWASP/CWE-mapped testing language, not blanket compliance/certification claims. |
| Achievements | Added résumé-reported Codeforces Expert rating and 300+ DSA problems. |
| Leadership | Updated SAC impact to 20+ team members, eight events, and 500+ attendees; retained IEEE logistics scope. |
| Brand/metadata | New page title, description, sharing image, and PR favicon match the default edition. |

## Removed from the new edition

- The blocking boot intro and 560vh forced scroll tour.
- Repeated mission/identity statements and the competing NullFrame branding.
- Simulated operational logs, rotating system-status messages, and pseudo-live statuses that did not help visitors assess the work.
- Separate project “journey” and “engineering” stories with repeated content.
- Invented first-person origins and failures that were not established by the résumé or repository documentation.
- Duplicate skill dashboards and the second résumé-skills keyword wall.
- A separate GitHub feed repeating the project list, assignment-only repositories, forks, and unrelated repository entries.
- Placeholder “coming soon” copy, disabled demo links, and previously listed live URLs that were not reverified.
- The secondary-school section to prioritize current university work and professional experience. Full education remains in the résumé.

The original edition retains its earlier content intentionally; it is an archived presentation, not the source for the new page.

## Claims handled conservatively

- Supply Chain Copilot's ~40% trustworthiness improvement, 35ms cache average, and 500+ concurrent exports were not promoted. The README does not provide a reproducible evaluation for those numbers and describes some asynchronous features as planned.
- OpsPilot's ~65% incident reduction was not repeated without a comparison period, workload, or evaluation. The concrete gated workflow is stronger evidence.
- “100% environment isolation” was replaced by the actual sandbox controls; no absolute security guarantee is presented.
- SentinelAPI's “OWASP Top 10 compliance” was reframed as testing coverage and report mappings.
- Codeforces contest rank 7/17K+ was left out because no contest link was supplied. Rating is explicitly résumé-reported.
- “3 open-source projects” was not used as a global count. Public repositories do not necessarily have open-source licenses; ProjectX describes a proprietary license.
- Employer numbers remain as résumé-reported results, not claims of independent source-code or production verification.

## City design

The inspiration is the miniature, isometric world and evolving corporate campuses in [Silicon Valley's title sequence by yU+co](https://www.titledesignproject.com/silicon-valley-title-sequence-by-yuco/). The implementation uses original geometry, project names, and colors; it does not embed footage, music, or branded assets from the show.

- Supply Chain: sawtooth industrial roof and loading area.
- OpsPilot: observation/control tower.
- Visync: two office towers linked by a bridge.
- SentinelAPI: gateway with two defensive towers.
- ParkIntel: transit canopy and marked bays.
- MindBloom: glass conservatory and garden.
- Job Match: stepped office terraces.
- Color Vision: multicolor gallery façade and roof ring.
- CareerSchools: stepped headquarters and adjacent wing.
- SmileCloud: compact research campus.
- HireFT: office campus with an attached wing.

Roads, crosswalks, moving cars, parks, small residential buildings, rooftop signs, and a typographic “THE VALLEY” monument establish the neighbourhood. It can be orbited without stealing wheel scrolling for zoom. A directory gives every story a keyboard-accessible entry point.

## Implementation and verification

- Content: `src/data/valley.ts`.
- Default presentation: `src/components/PortfolioExperience.tsx` and `src/app/valley.css`.
- Geometry and rendering: `src/components/valley/ValleyBuildings.tsx` and `ValleyScene.tsx`.
- Native dialog supplies focus containment, Escape handling, and return-to-trigger focus.
- Animations pause offscreen and while a case study is open; a manual pause and system reduced-motion setting are supported.
- No-WebGL and render-error paths show the same actionable landmark directory.
- Playwright coverage lives in `tests/valley.spec.ts`; original-city visual checks target `/classic`.
- No external site deployment, GitHub write, or employer-repository publication is part of this change.

## Useful next content additions

1. Add actual product screenshots or short recordings to the case studies.
2. Attach benchmark scripts, workloads, and evaluation conditions to headline numerical claims.
3. Add the exact Codeforces profile/contest link before highlighting the contest result.

### Completed validation

- TypeScript and final production build passed for `/` and `/classic`.
- Desktop and mobile suites: 12 tests passed, two platform-specific tests intentionally skipped. The browser teardown needed interruption after the assertions had completed; no test assertion failed in that pass.
- An additional desktop test passed for selecting the actual OpsPilot mesh and opening its matching story.
- Inspected production screenshots of the complete page, city, mobile layout, and Supply Chain Copilot dialog.
- Confirmed the new résumé download is byte-for-byte identical to the supplied PDF.
- No horizontal overflow at 1440px or 390px.
