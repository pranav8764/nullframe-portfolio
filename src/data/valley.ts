export type LandmarkKind = "project" | "experience";
export type ArchitectureKind = "warehouse" | "spire" | "twins" | "fortress" | "terminal" | "garden" | "terraces" | "gallery" | "headquarters" | "lab" | "office";
export type ValleyEntry = {
  id: string;
  name: string;
  shortName: string;
  category: string;
  kind: LandmarkKind;
  color: string;
  architecture: ArchitectureKind;
  position: [number, number, number];
  height: number;
  description: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  problem: string;
  solution: string;
  details: string[];
  limitation?: string;
  github?: string;
  source: string;
  featured?: boolean;
  role?: string;
  dates?: string;
};

const repo = (name: string) => `https://github.com/pranav8764/${name}`;
export const valleyProfile = {
  name: "Pranav Singh Rajoria",
  email: "pranavrajoria1@gmail.com",
  github: "https://github.com/pranav8764",
  linkedin: "https://www.linkedin.com/in/pranav-singh-rajoria-05a407314/",
  leetcode: "https://leetcode.com/u/pranav8764/",
  resume: "/resume.pdf"
};

export const valleyEntries: ValleyEntry[] = [
  {
    id: "supply-chain", name: "Supply Chain Copilot", shortName: "Supply Chain", category: "Applied AI", kind: "project",
    color: "#e7754a", architecture: "warehouse", position: [-3.25, 0, 0], height: 1.65, featured: true,
    description: "Turning scattered industrial documents into answers engineers can trace back to the source.",
    stack: ["Go", "FastAPI", "LangGraph", "pgvector", "MinIO", "Docker"],
    metrics: [{ value: "12", label: "domain schemas" }, { value: "6", label: "access roles" }],
    problem: "Maintenance logs, inspection reports, and scanned manuals hold useful knowledge, but finding a reliable answer across them is slow.",
    solution: "A Go API handles identity, uploads, and document access. An internal Python service extracts text, applies OCR, and runs a LangGraph retrieval pipeline that returns cited answers. PostgreSQL and pgvector keep documents, assets, and evidence connected.",
    details: ["Document-level access filtering before answer generation.", "Citation validation, confidence scores, and conversation memory.", "Root-cause reports and CSV, PDF, and DOCX exports."],
    limitation: "Deeper graph reasoning and Redis Streams are planned for the next iteration.",
    github: repo("ProjectX"), source: "ProjectX README and the supplied résumé. Schema and role counts are documented in the repository."
  },
  {
    id: "opspilot", name: "OpsPilot", shortName: "OpsPilot", category: "Developer tools", kind: "project",
    color: "#7263bc", architecture: "spire", position: [0, 0, -3.1], height: 3.1, featured: true,
    description: "From production incident to a tested draft fix—with a human approving the exact change.",
    stack: ["Go", "Python", "gRPC", "NATS", "pgvector", "Docker"],
    metrics: [{ value: "Human", label: "approval before writes" }, { value: "Isolated", label: "patch verification" }],
    problem: "An AI-generated fix needs evidence, a known code version, and a safe way to test it before it touches a repository.",
    solution: "OpsPilot retrieves a pinned repository snapshot, diagnoses logs, proposes a bounded patch, and compares baseline and patched tests in a hardened Docker runner. An expiring approval binds the exact diff and base commit before a draft PR is opened.",
    details: ["Clerk workspace permissions and encrypted provider tokens.", "NATS JetStream ingestion with database recovery.", "No-network, non-root verification with a read-only container root."],
    limitation: "Creates draft PRs after approval; it does not merge, deploy, or roll back. A patch without recognized tests remains unverified.",
    github: repo("OpsPilot"), source: "OpsPilot README. Capabilities are repository-documented; no production incident-reduction claim is used."
  },
  {
    id: "visync", name: "Visync", shortName: "Visync", category: "Realtime systems", kind: "project",
    color: "#328fb7", architecture: "twins", position: [0, 0, 0], height: 2.05, featured: true,
    description: "A shared whiteboard that keeps drawing, presence, and history in sync across a room.",
    stack: ["Spring Boot", "Next.js", "Konva.js", "SockJS", "PostgreSQL", "Redis"],
    metrics: [{ value: "90%", label: "smaller drawing payloads" }, { value: "<150ms", label: "room load time" }],
    problem: "Sending every pointer movement and storing every drawing point creates too much network traffic and expensive board reloads.",
    solution: "A server-authoritative Spring Boot engine routes room events over SockJS. Client-side Ramer–Douglas–Peucker simplification reduces stroke data, while asynchronous writes and compacted snapshots keep persistence off the realtime path.",
    details: ["Drawing, cursors, room presence, chat, and synchronized undo/redo.", "Resolution-independent canvas coordinates and zoom/pan.", "Snapshot-backed recovery and PNG board export."],
    github: repo("Visync"), source: "Visync README and supplied résumé. The résumé reports the room-load result; the README documents stroke simplification."
  },
  {
    id: "sentinelapi", name: "SentinelAPI", shortName: "SentinelAPI", category: "Security", kind: "project",
    color: "#bb8140", architecture: "fortress", position: [3.25, 0, 0], height: 1.8, featured: true,
    description: "API vulnerability scanning and a live view of suspicious proxy traffic.",
    stack: ["Node.js", "Express", "MongoDB", "Socket.IO", "JWT"],
    metrics: [{ value: "12", label: "attack categories" }, { value: "50+", label: "threat patterns" }],
    problem: "Developers need a practical way to inspect authentication, injection risks, rate limits, and misconfiguration across their APIs.",
    solution: "An Express scanner checks endpoints and authentication flows. A proxy mode streams traffic and security alerts through Socket.IO, with MongoDB-backed rate-limit rules and reports mapped to OWASP and CWE categories.",
    details: ["OAuth, JWT, API-key, and session checks.", "Four severity levels with actionable remediation.", "Hot-reloadable rate limits and JSON/HTML reports."],
    limitation: "A security testing project with OWASP-mapped coverage; this is not a certification or a guarantee that an API is secure.",
    github: repo("SentinelAPI"), source: "SentinelAPI README and supplied résumé. The résumé reports attack-category and threat-pattern counts."
  },
  {
    id: "parkintel", name: "ParkIntel", shortName: "ParkIntel", category: "Machine learning", kind: "project",
    color: "#d78148", architecture: "terminal", position: [3.25, 0, 3.1], height: 1.15,
    description: "A map-based command center for illegal-parking hotspot predictions.",
    stack: ["Next.js", "Go", "ONNX", "PostgreSQL", "Docker"],
    metrics: [{ value: "3", label: "model families" }, { value: "ONNX", label: "API-side inference" }],
    problem: "A trained model is only useful to an operations team when its predictions are available through a usable map and API.",
    solution: "A Next.js command center calls a Go API that serves ONNX model predictions. PostgreSQL holds the operational data, and Docker Compose brings the frontend, model runtime, and database together.",
    details: ["LightGBM, XGBoost, and RandomForest model artifacts.", "Model files mounted into the inference runtime.", "Containerized services and database health checks."],
    github: repo("ParkIntel"), source: "ParkIntel README. No deployment uptime or model-accuracy claim is made."
  },
  {
    id: "mindbloom", name: "MindBloom", shortName: "MindBloom", category: "Product engineering", kind: "project",
    color: "#488f68", architecture: "garden", position: [0, 0, 3.1], height: 1.35,
    description: "Journaling, habit tracking, and shared challenges in one approachable wellness app.",
    stack: ["React", "Node.js", "Socket.IO", "MongoDB"],
    metrics: [{ value: "Live", label: "challenge rooms" }, { value: "Daily", label: "journals and habits" }],
    problem: "A wellbeing tracker needs to make daily reflection easy and give users a reason to return.",
    solution: "MindBloom combines guided journals and mood trends with streaks, achievements, and realtime public or private challenge rooms. JWT authentication and MongoDB keep each user’s activity attached to their account.",
    details: ["Mood and habit dashboards.", "XP, levels, and achievement badges.", "Socket.IO-powered group challenges."],
    github: repo("MIndBloom1"), source: "MindBloom README. Presented as a wellness tracking product, without clinical outcome claims."
  },
  {
    id: "job-match", name: "Job Match Analyzer", shortName: "Job Match", category: "AI workflows", kind: "project",
    color: "#a86992", architecture: "terraces", position: [-3.25, 0, 3.1], height: 1.5,
    description: "Compare a résumé to a job description and turn missing skills into useful next steps.",
    stack: ["React", "Express", "Puppeteer", "Groq", "MongoDB", "fast-check"],
    metrics: [{ value: "4", label: "matching dimensions" }, { value: "PDF", label: "résumé input" }],
    problem: "Keyword overlap alone cannot explain how a résumé fits a role or what the candidate should improve.",
    solution: "Platform-aware scrapers extract job requirements. A matching engine compares skills, experience, education, and responsibilities, while Groq generates improvement suggestions and MongoDB stores analysis history.",
    details: ["Parsers for Greenhouse, Lever, and Ashby with a generic fallback.", "Fuzzy skill matching and synonym handling.", "Vitest, Jest, and property-based checks with fast-check."],
    github: repo("HireFT-Assignment"), source: "HireFT-Assignment README. This is a separate personal project, not a claim about the HireFT production platform."
  },
  {
    id: "color-vision", name: "Color Vision Explorer", shortName: "Color Vision", category: "Android", kind: "project",
    color: "#b85960", architecture: "gallery", position: [-6.5, 0, 0], height: 1.25,
    description: "An Android exploration of color perception, with Ishihara-style plates and image filters.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "MVVM"],
    metrics: [{ value: "10", label: "digital test plates" }, { value: "MVVM", label: "app architecture" }],
    problem: "Color-vision concepts are easier to understand through interactive examples than static descriptions.",
    solution: "A Compose interface guides users through digital plates, presents explanatory results, and uses ColorMatrix filters to simulate different color-vision experiences. ViewModels separate interaction state from the screens.",
    details: ["Introduction, questions, and results navigation.", "Light and dark themes.", "Result sharing and image simulation."],
    limitation: "An educational screening demo, not a medical diagnosis.",
    github: repo("ColourBlindnessDetection"), source: "ColourBlindnessDetection README. Reframed as an educational app rather than a diagnostic tool."
  },
  {
    id: "careerschools", name: "CareerSchools", shortName: "CareerSchools", category: "Work experience", kind: "experience",
    color: "#416ca8", architecture: "headquarters", position: [-3.25, 0, -3.1], height: 2.55,
    role: "Software Engineering Intern · Backend", dates: "Aug 2026 — Present",
    description: "Tenant isolation and typed API contracts for a multi-tenant LMS used by career schools.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Better Auth", "Jest"],
    metrics: [{ value: "70+", label: "tables protected by RLS" }, { value: "400+", label: "secured endpoints" }],
    problem: "Many schools share one backend, so one school's data must never reach another, at the database or the API.",
    solution: "PostgreSQL row-level security is forced on every tenant table, with the tenant set per transaction so a query without one returns nothing. Guards deny by default and check a five-role permission matrix on each endpoint.",
    details: ["OpenAPI contracts generated from backend DTOs keep four client apps type-safe.", "3,000+ Jest/Supertest tests.", "CI fails when a tenant table is missing row-level security."],
    source: "Supplied résumé and the CareerSchools codebase. Metrics are résumé-reported; private repositories are not exposed."
  },
  {
    id: "smilecloud", name: "SmileCloud Family Dental", shortName: "SmileCloud", category: "Work experience", kind: "experience",
    color: "#4caaa1", architecture: "lab", position: [3.25, 0, -3.1], height: 1.95,
    role: "Machine Learning Intern", dates: "Jun 2026 — Jul 2026",
    description: "A compact Text-to-SQL assistant designed for fast, read-only dental-data queries.",
    stack: ["Python", "MLX", "Transformers", "NLP"],
    metrics: [{ value: "~1.5s", label: "end-to-end latency" }, { value: "125M", label: "model parameters" }],
    problem: "A domain-specific data assistant needs useful query generation without allowing destructive SQL or requiring a large inference footprint.",
    solution: "Worked on a SELECT-only model trained with SQaLe, OpenDental, and refusal examples. On-device optimization combined sparse attention, Muon, and TurboQuant to reduce memory usage and improve inference throughput.",
    details: ["512K+ SQaLe samples, 5K OpenDental examples, and 10K refusal cases.", "99.2% accuracy blocking non-SELECT SQL.", "~45% lower VRAM usage and ~30% higher throughput."],
    source: "Supplied résumé. Performance and evaluation figures are résumé-reported; internal datasets and employer code are not published here."
  },
  {
    id: "hireft", name: "HireFT", shortName: "HireFT", category: "Work experience", kind: "experience",
    color: "#ca6c54", architecture: "office", position: [6.5, 0, 0], height: 1.95,
    role: "Software Engineering Intern", dates: "Mar 2026 — May 2026",
    description: "Concurrent job ingestion, faster search, and a two-call résumé-generation pipeline.",
    stack: ["Go", "PostgreSQL", "AWS S3", "AWS SQS", "Groq", "Caffeine"],
    metrics: [{ value: "~350K", label: "job listings per day" }, { value: "120→15s", label: "résumé generation" }],
    problem: "A job platform needs fresh listings, responsive filtering, and résumé generation that does not keep applicants waiting.",
    solution: "Built a 20-worker Go scraper with batched PostgreSQL inserts and S3/SQS workflows. A two-call Groq flow separated requirement extraction from content generation, while GIN indexing and caching reduced filter latency.",
    details: ["~350K listings/day at 99.7% uptime.", "Job filters reduced from 8 seconds to 500ms across 500K+ records.", "Caffeine caching with an 85% hit rate."],
    source: "Supplied résumé. Throughput, uptime, and latency figures are résumé-reported."
  }
];

export const featuredProjects = valleyEntries.filter(entry => entry.featured);
export const otherProjects = valleyEntries.filter(entry => entry.kind === "project" && !entry.featured);
export const workExperience = ["careerschools", "smilecloud", "hireft"].map(id => valleyEntries.find(entry => entry.id === id)!);
export const capabilities = [
  { name: "Backend & systems", tools: "Go · Java · Spring Boot · NestJS · gRPC · WebSockets", proof: "Concurrent pipelines, realtime collaboration, and tenant boundaries." },
  { name: "Applied AI", tools: "Python · LangGraph · RAG · Transformers · MLX · ONNX", proof: "Cited retrieval, domain-specific models, and inference inside products." },
  { name: "Data & infrastructure", tools: "PostgreSQL · pgvector · Redis · NATS · AWS · Docker", proof: "Durable jobs, vector search, caching, and isolated execution." },
  { name: "Product & quality", tools: "Next.js · React · TypeScript · Jest · Vitest · fast-check", proof: "Interfaces, API contracts, integration tests, and property-based testing." }
];
