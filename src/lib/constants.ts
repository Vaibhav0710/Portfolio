/**
 * All text on the portfolio lives in this one file.
 *
 * Source of truth: career/master_profile.yaml (ids in the comments, e.g. [exp_1.b34]),
 * with wording taken from the approved CV (career/cv/cv_general.tex) and the
 * LinkedIn/Naukri pack (career/packs/2026-10-08_linkedin_naukri_pack.md).
 * Select, reorder and reword only. Never add a number, tool or claim that is not in the master profile.
 */

export interface NavLink {
  name: string;
  href: string;
}

/** A figure in the production snapshot */
export interface Stat {
  figure: string;
  label: string;
}

export interface RoleBullet {
  title: string;
  text: string;
}

export interface Role {
  title: string;
  company: string;
  description: string;
  period: string;
  stack: string[];
  /** Always visible, strongest first */
  highlights: RoleBullet[];
  /** Behind the "more" disclosure */
  more: RoleBullet[];
}

export interface Service {
  icon: "api" | "data" | "llm";
  title: string;
  body: string;
  stack: string;
}

/** One stop on the journey of a vote through the voting system */
export interface Step {
  n: string;
  title: string;
  body: string;
  tech: string;
}

export interface Proof {
  figure: string;
  title: string;
  body: string;
}

export interface RepoLink {
  name: string;
  link: string;
}

export interface Project {
  title: string;
  period: string;
  stack: string;
  summary: string;
  link: string;
}

export interface MinorProject {
  name: string;
  description: string;
  links: RepoLink[];
}

/** where: "work" = used in paid work at IntelligentDX, "projects" = personal projects and training only */
export interface Skill {
  name: string;
  where: "work" | "projects";
}

export interface SkillGroup {
  category: string;
  items: Skill[];
}

export interface SkillFilter {
  id: "all" | Skill["where"];
  label: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  /** A short description, shown as its own paragraph */
  note?: string;
  /** Shown on the institution line after the period */
  grade?: string;
  modules?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  /** Public link to the certificate; leave out while the file is not publicly viewable */
  link?: string;
}

export interface ContactLink {
  label: "Email" | "Phone" | "LinkedIn" | "GitHub";
  value: string;
  href: string;
}

// ==========================================
// Person and links [personal]
// ==========================================
export const PERSON = {
  name: "Vaibhav Jain",
  role: "Java backend developer",
  // Approved headline (targets/naukri.yaml, first rotation entry, shortened)
  headline: "Java Spring Boot Developer | Backend, around 2 years | Spring Boot, Spring Security, Spring Data JPA, Microservices",
  email: "vaibhav.jain.careers@gmail.com",
  // Shown in Contact (decided 2026-11-22)
  phone: "+91 8600948208",
  phoneLink: "tel:+918600948208",
  location: "Pune, India",
  linkedin: "https://www.linkedin.com/in/-vaibhavjain/",
  linkedinLabel: "linkedin.com/in/-vaibhavjain",
  github: "https://github.com/Vaibhav0710",
  githubLabel: "github.com/Vaibhav0710",
  sourceCode: "https://github.com/Vaibhav0710/Portfolio",
  // The hero shows the light photo in the light theme and the dark one in the dark theme
  photo: { light: "/api/profile-photo?theme=light", dark: "/api/profile-photo?theme=dark" },
  // CV lives in Google Drive (career/cv PDF, replaced with "Upload new version" so this link never changes)
  cv: "https://drive.google.com/uc?export=download&id=1Xc38Mk7qPtW-W6wwbd1RVbXLqIZ8Odv4",
  siteUrl: "https://vaibhav-jain.dev",
  // [qa_bank: notice_period, relocation]
  noticePeriod: "30 days",
  openTo: "any city in India, remote, or relocating to the UAE, Europe, Japan, Canada or the USA",
};

// Button and link labels shared by the navbar and the hero, not claims
export const ACTION_LABELS = {
  email: "Email Vaibhav",
  cv: "Download CV",
  linkedin: "LinkedIn",
  github: "GitHub",
  hire: "Hire / Contact",
};

// UI labels for the section links, not claims
export const NAV_LINKS: NavLink[] = [
  { name: "Work", href: "#work" },
  { name: "Projects", href: "#projects" },
  { name: "Freelance", href: "#freelance" },
  { name: "Skills", href: "#skills" },
  { name: "Connect", href: "#contact" },
];

// ==========================================
// Hero [sum_1, sum_2, sum_5, proj_1.b10, qa_bank: notice_period]
// ==========================================
export const HERO = {
  badge: "Open to backend roles & freelance · 30-day notice",
  // Shown only in the dark theme, as a terminal prompt
  prompt: "$ whoami",
  headline: "Reliable backend systems, idempotent APIs, and clean data pipelines.",
  // The paid stack and the Java project work stay in separate sentences: Java is not paid experience
  pitch:
    "I'm Vaibhav Jain, a Java backend developer. I have around 2 years of experience shipping production healthtech services on Google Cloud in Python, Node.js and C#/.NET, and I build with Java and Spring Boot in a 6-service system covered by 254 tests.",
};

// [sum_1, sum_6]
export const SNAPSHOT = {
  label: "Production snapshot",
  period: "Apr 2025 – present",
  notice: `Notice period: ${PERSON.noticePeriod}`,
  place: "Pune · remote · relocation",
};

export const STATS: Stat[] = [
  { figure: "400+", label: "PRs authored" },
  { figure: "180+", label: "PRs reviewed" },
  { figure: "~2 yrs", label: "in production backend" },
  { figure: "59", label: "designs, API contracts and runbooks" },
];

// ==========================================
// Experience: one company, one full-time role [exp_1.r1]
// Paid work is Python, Node.js and C#/.NET. Never write or imply Java here.
// ==========================================
export const WORK_SECTION = {
  heading: "Work",
  intro: "Around 2 years at IntelligentDX building healthtech scheduling, EHR integrations and cloud sync pipelines.",
  // UI label, not a claim
  more: "More work at IntelligentDX",
};

export const EXPERIENCE: Role = {
  title: "Junior Software Developer",
  company: "IntelligentDX",
  description: "Healthtech software for eye-care practices · Full-time · Pune",
  period: "Apr 2025 – present",
  stack: [
    "Python (Flask)",
    "Node.js (Express)",
    "C#/.NET",
    "PostgreSQL",
    "MongoDB",
    "Redis",
    "BigQuery",
    "Google Cloud",
    "FHIR R4",
  ],
  highlights: [
    {
      // [exp_1.b34]
      title: "Treatment-plan booking API",
      text: "Books every visit of a multi-appointment plan across up to 15 parallel lanes, with atomic slot reservation, one audit row per appointment and 200/207/422 responses. In production since September 2026.",
    },
    {
      // [exp_1.b29]
      title: "Background sync at scale",
      text: "Designed background sync (Cloud Scheduler to Cloud Run Jobs to PostgreSQL) for 213 providers × 111 locations × 70 visit types, replacing slow or timing-out external calls with indexed database reads.",
    },
    {
      // [exp_1.b32, exp_1.b28]
      title: "Faster slot search, FHIR R4 move",
      text: "Cut the slot-search API from about 2.7–3.6 s to 1.7–2.5 s with a concurrent pager, and moved scheduling APIs to an EHR’s FHIR R4 API with unchanged API contracts.",
    },
    {
      // [exp_1.b20, exp_1.b21]
      title: "AI rule-generation platform",
      text: "Designed a rule-generation platform around Claude (architecture, low-level design, API contract) with validation gates and a repair loop. Prompt caching cut cost per generated rule by about 27–31%.",
    },
    {
      // [exp_1.b1, exp_1.b2]
      title: "MongoDB to PostgreSQL migration",
      text: "Migrated 10 API read paths across 5 C#/.NET microservices in about 8 weeks (PL/pgSQL functions, Dapper repository layer, feature-flag fallback), verified with identical responses. 7 of them run in production.",
    },
  ],
  more: [
    {
      // [exp_1.b23]
      title: "Cancel and reschedule, safely",
      text: "Built cancel and reschedule APIs on an EHR with no native reschedule: book the new slot first, retry at timed offsets, return HTTP 207 on partial success and keep a full audit trail.",
    },
    {
      // [exp_1.b30]
      title: "Accuracy dashboard, end to end",
      text: "Owned an accuracy dashboard (Flask and React/TypeScript) and redefined its metric to count only verified rows. QA reconciliation against the database passed 228 of 229 checks.",
    },
    {
      // [exp_1.b7]
      title: "SSO with Azure AD",
      text: "Built SSO login, token-validation and token-refresh APIs in a .NET identity service using Microsoft Azure AD.",
    },
    {
      // [exp_1.b13, exp_1.b14]
      title: "Claim-scrubbing integration",
      text: "Built the first version in Node.js: an XML-to-JSON claim gateway and a Redis-first cache with PostgreSQL and Firestore fallbacks.",
    },
  ],
};

// ==========================================
// Lead project: the voting system [proj_1]
// One PostgreSQL database with a schema per service [proj_1.b1], never "a database per service".
// ==========================================
export const LEAD_PROJECT: Project = {
  title: "Blockchain-inspired online voting system",
  period: "Apr 2026 – present",
  stack: "Java 17 · Spring Boot · Spring Cloud · Kafka · Redis · PostgreSQL · Docker",
  summary:
    "An election platform split into 6 Spring Boot services, built so that nobody can vote twice and any tampering with a stored vote can be detected.",
  link: "https://github.com/Vaibhav0710/Voting_System",
};

// One vote, start to finish [proj_1.b1, proj_1.b2, proj_1.b3, proj_1.b5]
export const JOURNEY: Step[] = [
  {
    n: "01",
    title: "API gateway",
    body: "Spring Cloud Gateway routes the request, applies rate limits and validates the JWT. Eureka handles service discovery.",
    // The gateway validates the JWT without Spring Security, which lives in the user service [proj_1.b4]
    tech: "Spring Cloud Gateway · Eureka · JWT",
  },
  {
    n: "02",
    title: "Idempotency first",
    body: "If this voter already used the same idempotency key, the original receipt comes back (200) instead of a new vote.",
    tech: "Redis · PostgreSQL",
  },
  {
    n: "03",
    title: "Three double-vote guards",
    body: "A Redis check that returns 409.\nA database unique constraint on user and election.\nRedis-backed idempotency keys.",
    tech: "Redis · PostgreSQL",
  },
  {
    n: "04",
    title: "Resilient candidate check",
    body: "Retry, circuit breaker and bulkhead around the candidate service. If it is down, a Kafka-fed Redis cache answers; an unknown candidate gets 503, never a blind accept.",
    tech: "Resilience4j · OpenFeign",
  },
  {
    n: "05",
    title: "SHA-256 hash chain",
    body: "Every vote carries a SHA-256 hash, so any tampering with a stored vote can be detected.",
    tech: "Tamper detection",
  },
  {
    n: "06",
    title: "Kafka vote event",
    body: "The stored vote is published as an event for the rest of the system.",
    tech: "Apache Kafka",
  },
  {
    n: "07",
    title: "Result service",
    body: "A stateless result service aggregates results in real time from the vote events.",
    tech: "Spring Boot · Kafka consumer",
  },
];

// The path of one vote, client to result service [proj_1.b1, proj_1.b2, proj_1.b3, proj_1.b5]
export const VOTE_FLOW: string[] = [
  "Client",
  "API gateway (JWT)",
  "Voting service + Redis",
  "PostgreSQL",
  "Kafka",
  "Result service",
];

// The highlighted step of VOTE_FLOW: where double votes are stopped
export const VOTE_FLOW_GUARD = "Voting service + Redis";

// The order of checks in the vote demo, as in the voting service: the hash is built before the insert [proj_1.b2, proj_1.b5]
export const VOTE_STEP_LABELS: string[] = [
  "Idempotency key used before by this voter?",
  "Redis: already voted in this election?",
  "Candidate valid? (Resilience4j, cache fallback)",
  "SHA-256 hash, chained to the previous vote",
  "Insert vote (unique user + election)",
  "Publish vote event to Kafka",
];

// UI labels for the projects section, not claims
export const PROJECTS_SECTION = {
  heading: "Projects",
  intro: "Java and Spring Boot systems built outside work, focused on data integrity and clear boundaries.",
};

// UI labels for the voting project card, not claims
export const VOTING_SECTIONS = {
  flowLabel: "Vote request flow",
  breakdownToggle: "Service breakdown",
  reposHeading: "One repository per service",
  demoToggle: "Try to vote twice (live demo)",
  demoIntro:
    "Cast a vote, then try again with a new request, or retry the exact same one. The checks run in the same order as the real voting service, with the same status codes and messages.",
  proofHeading: "Tested, broken on purpose, measured",
  codeButton: "View the code",
};

// UI labels for the vote demo, not claims; the explanations restate proj_1.b2 and proj_1.b5
export const VOTE_DEMO = {
  castNew: "Cast vote (new request)",
  retrySame: "Retry same request",
  reset: "Reset",
  requestLabel: "Request",
  checksLabel: "Checks",
  responseLabel: "Response",
  responseBodyLabel: "Response body",
  waiting: "waiting",
  waitingBody: '// Press "Cast vote" to send the request.',
  explainCreated:
    "A new vote: every check passed, the vote was hashed into the chain and published to Kafka for the result service.",
  explainReplay:
    "Same idempotency key as before: the original receipt comes back and no second vote is stored.",
  explainConflict:
    "A new request from a voter who already voted: the Redis check stops it before anything is stored. If it slipped past, the unique constraint on user and election would still refuse it.",
  caption: "Simulated in your browser: ids and hashes are random. The real endpoint lives in the voting service on GitHub.",
  stepStatus: {
    idle: "not run",
    run: "checking",
    pass: "pass",
    hit: "replay",
    stop: "stopped",
    skip: "skipped",
  },
};

// [proj_1.b10, proj_1.b9, proj_1.b6, proj_1.b8, proj_1.b7]
// The load run is 1,000 votes ramped over 60 s, never "1,000 concurrent votes".
export const PROOF: Proof[] = [
  {
    figure: "254",
    title: "Automated tests",
    body: "Across the 6 services, including Testcontainers integration tests on PostgreSQL 16 and an 80% line-coverage gate on the voting service.",
  },
  {
    figure: "0 errors",
    title: "1,000 votes, ramped over 60 s",
    body: "Gatling load test: p95 163 ms, p99 282 ms, every vote stored once and the hash chain valid.",
  },
  {
    figure: "1 of 100",
    title: "Near-simultaneous votes",
    body: "100 near-simultaneous votes from one voter stored exactly one.",
  },
  {
    figure: "8 / 8",
    title: "Chaos checks passed",
    body: "Stopped the candidate service mid-election: known candidates kept voting from the cache, unknown ones got 503, and the gateway circuit closed again after the restart.",
  },
  {
    figure: "12 pods",
    title: "Kubernetes on a local kind cluster",
    body: "Kustomize manifests with probes and replicas; the 14-check end-to-end test passed through the gateway.",
  },
  {
    figure: "6 / 6",
    title: "Services observed",
    // Eureka has metrics and logs but no tracing [proj_1.b7]
    body: "Prometheus metrics from all 6 services through Micrometer, a Grafana dashboard, plus Zipkin tracing and JSON logs shipped to Elasticsearch and Kibana.",
  },
];

// One public repo per service [proj_1.evidence_base]
export const VOTING_REPOS: RepoLink[] = [
  { name: "User service", link: "https://github.com/Vaibhav0710/Voting_User_Service" },
  { name: "Candidate service", link: "https://github.com/Vaibhav0710/Voting_Candidate_Service" },
  { name: "Voting service", link: "https://github.com/Vaibhav0710/Voting_Voting_Service" },
  { name: "Result service", link: "https://github.com/Vaibhav0710/Voting_Result_Service" },
  { name: "API gateway", link: "https://github.com/Vaibhav0710/Voting_Api-Gateway" },
  { name: "Eureka server", link: "https://github.com/Vaibhav0710/Voting_Eureka_Server" },
];

// ==========================================
// Other projects [proj_6, proj_3, proj_4, proj_5, ach_1]
// ==========================================
// [proj_6.b1, proj_6.b2, proj_6.b4] Live-checked against Ollama and Gemini only; never "tested against Anthropic's API"
const LLM_CONNECTOR_PROJECT: Project = {
  title: "LLM connector",
  period: "Dec 2026",
  stack: "Java 21 · Spring Boot 4 · PostgreSQL",
  summary:
    "A cloneable Spring Boot service that puts LLM providers behind one REST API: it lists each model's tokens used and left, and sends conversations through three hand-written adapters (OpenAI-compatible, Anthropic, Gemini), whole or streamed as Server-Sent Events. Daily and monthly token budgets come from its own PostgreSQL ledger; a call over budget gets 429 before the provider is called. 147 tests at 96% coverage, checked end to end against a local Ollama model and the Gemini API.",
  link: "https://github.com/Vaibhav0710/LLM_Connector_BoilerPlate",
};

const COURIER_PROJECT: Project = {
  // [proj_3.b1, proj_3.b2]
  title: "Courier management system",
  period: "2025",
  stack: "Java · Spring Boot · MySQL · React",
  summary:
    "A full-stack courier platform with Admin, User and Delivery Partner modules. Spring Boot REST backend with Spring Data JPA and MySQL, secured with Spring Security and JWT, validated with Bean Validation and documented with springdoc OpenAPI. React frontend.",
  link: "https://github.com/Vaibhav0710/Courier-management-system",
};

// Cards in the "Other projects" section, strongest first
export const PROJECT_CARDS: Project[] = [LLM_CONNECTOR_PROJECT, COURIER_PROJECT];

// UI labels for the other projects, not claims
export const OTHER_PROJECTS = {
  codeLink: "Code on GitHub",
  earlierHeading: "Earlier practice",
};

export const MINOR_PROJECTS: MinorProject[] = [
  {
    // [proj_5, ach_1]
    name: "DSA practice in Java",
    description: "Leetcode-solution and Daily_DSA repositories. LeetCode 100 Days Badge 2024.",
    links: [
      { name: "Leetcode-solution", link: "https://github.com/Vaibhav0710/Leetcode-solution" },
      { name: "Daily_DSA", link: "https://github.com/Vaibhav0710/Daily_DSA" },
    ],
  },
  {
    // [proj_4] console app: no React, no Spring Boot, no payments
    name: "Rent_A_Car",
    description: "Console car-rental system with admin and customer menus. Core Java, JDBC, MySQL, Maven.",
    links: [{ name: "Code", link: "https://github.com/Vaibhav0710/Rent_A_Car" }],
  },
  {
    // [proj_4] console app: no React, no Spring Boot, no Tailwind
    name: "Pizza-Shop",
    description: "Console pizza-ordering system with sign-up, menu, cart and orders. Core Java, JDBC, MySQL.",
    links: [{ name: "Code", link: "https://github.com/Vaibhav0710/Pizza-Shop" }],
  },
];

// ==========================================
// Freelance: services backed by work already done
// ==========================================
export const FREELANCE_SECTION = {
  heading: "Freelance",
  intro: "Available part-time for scoped backend work: APIs, data pipelines and database migrations.",
};

export const SERVICES: Service[] = [
  {
    // [exp_1.b34, exp_1.b23, proj_1.b2, proj_3.b1]
    icon: "api",
    title: "Backend APIs",
    body: "Idempotent REST services in Java/Spring Boot, Python or Node.js, with clean contracts and authentication.",
    stack: "Spring Boot · Flask · Express",
  },
  {
    // [exp_1.b29, exp_1.b14, exp_1.b1]
    icon: "data",
    title: "Data and cloud sync",
    body: "Scheduled sync jobs, Redis caching layers and MongoDB to PostgreSQL migrations with a fallback path.",
    stack: "PostgreSQL · Redis · Google Cloud",
  },
  {
    // [exp_1.b20, exp_1.b21]
    icon: "llm",
    title: "LLM workflows",
    body: "Structured generation pipelines with validation gates, repair loops and prompt caching to control cost.",
    stack: "Claude API · Validation",
  },
];

// ==========================================
// Skills: backend only, Java first [skills, proj_1.b10]
// ==========================================
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "Java", where: "projects" },
      { name: "Python", where: "work" },
      { name: "JavaScript (Node.js)", where: "work" },
      { name: "C#", where: "work" },
      { name: "SQL (PL/pgSQL)", where: "work" },
    ],
  },
  {
    category: "Frameworks",
    items: [
      { name: "Spring Boot", where: "projects" },
      { name: "Spring Security", where: "projects" },
      { name: "Spring Data JPA", where: "projects" },
      { name: "Spring Cloud Gateway", where: "projects" },
      { name: "Flask", where: "work" },
      { name: "Express.js", where: "work" },
      { name: "ASP.NET Core", where: "work" },
    ],
  },
  {
    category: "Data",
    items: [
      { name: "PostgreSQL", where: "work" },
      { name: "Redis", where: "work" },
      { name: "MongoDB", where: "work" },
      { name: "BigQuery", where: "work" },
      { name: "Firestore", where: "work" },
      { name: "Apache Kafka", where: "projects" },
      { name: "MySQL", where: "projects" },
    ],
  },
  {
    category: "Reliability and testing",
    items: [
      { name: "Resilience4j", where: "projects" },
      { name: "JUnit 5", where: "projects" },
      { name: "Mockito", where: "projects" },
      { name: "Testcontainers", where: "projects" },
      { name: "Gatling", where: "projects" },
    ],
  },
  {
    category: "Cloud and ops",
    items: [
      { name: "Google Cloud (Cloud Run, Cloud Run Jobs, Cloud Scheduler, Cloud Build)", where: "work" },
      { name: "Docker", where: "work" },
      { name: "Git", where: "work" },
      { name: "CI/CD", where: "work" },
      // Local kind cluster only, never a cloud or production cluster [proj_1.b8]
      { name: "Kubernetes (local kind)", where: "projects" },
      { name: "Prometheus and Grafana", where: "projects" },
    ],
  },
  {
    category: "Practices",
    items: [
      { name: "REST API design", where: "work" },
      { name: "Microservices", where: "work" },
      { name: "Idempotency and audit trails", where: "work" },
      { name: "Concurrency", where: "work" },
      { name: "Caching", where: "work" },
      { name: "FHIR R4", where: "work" },
      { name: "LLM integration", where: "work" },
    ],
  },
];

// UI labels for the skill filter, not claims
export const SKILL_FILTERS: SkillFilter[] = [
  { id: "all", label: "All" },
  { id: "work", label: "Used at work" },
  { id: "projects", label: "Projects and training" },
];

// UI labels for the skills section, not claims
export const SKILLS_SECTION = {
  heading: "Skills & Education",
  intro: "Filter by where each technology was used: production healthtech, or Java projects and training.",
  filterLabel: "Filter skills",
  legend: "Filled dot: used in paid work at IntelligentDX. Ring: personal projects and training.",
  // Read after each chip, since the dot itself is decorative
  workNote: "used at work",
  projectsNote: "projects and training",
};

// ==========================================
// Education and certifications [edu_1, edu_2, cert_1..4, ach_1]
// ==========================================
// [edu_1] Short forms of C-DAC's official PG-DAC module names (cdac.in, checked 2026-10-09)
const PG_DAC_MODULES: string[] = [
  "OOP with Java",
  "Algorithms and Data Structures in Java",
  "Web-based Java (J2EE)",
  "Database Technologies",
  "Operating Systems",
  ".NET (C#)",
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "PG-DAC, CDAC",
    institution: "Sunbeam Institute of Information Technology, Pune",
    period: "Sep 2024 – Feb 2025",
    note: "C-DAC's full-time, 900-hour advanced computing programme, where Java became my core language. It ended with a 120-hour capstone project.",
    modules: PG_DAC_MODULES,
  },
  {
    // [edu_2] degree title confirmed 2026-10-10 against the SPPU result sheet
    degree: "B.E., Mechanical Engineering",
    institution: "Modern Education Society's College of Engineering, Pune (Savitribai Phule Pune University)",
    period: "2019 – 2023",
    grade: "CGPA 7.48",
  },
];

// UI labels for the education section, not claims
export const EDUCATION_SECTION = {
  heading: "Education",
  certificationsHeading: "Certifications",
  certificateLink: "view certificate",
};

export const CERTIFICATIONS: Certification[] = [
  {
    // [cert_1]
    name: "Java Full Stack LIVE Course",
    issuer: "Spark 2.0",
    link: "https://drive.google.com/file/d/1wzmtmsWBLMzwFw_TAUU_146hK4m3yOVL/view?usp=sharing",
  },
  {
    // [cert_4]
    name: "Node JS Certification Course",
    issuer: "Scaler",
    date: "Feb 2024",
  },
  {
    // [cert_3] The Drive file is private (HTTP 401 on 2026-10-09), so it has no link until it is shared publicly
    name: "Google Cloud Bootcamp",
    issuer: "GeeksforGeeks",
  },
  {
    // [ach_1]
    name: "100 Days Badge 2024",
    issuer: "LeetCode",
  },
];

// ==========================================
// Contact [personal]
// ==========================================
export const CONTACT_LINKS: ContactLink[] = [
  { label: "Email", value: PERSON.email, href: `mailto:${PERSON.email}` },
  { label: "Phone", value: PERSON.phone, href: PERSON.phoneLink },
  { label: "LinkedIn", value: PERSON.linkedinLabel, href: PERSON.linkedin },
  { label: "GitHub", value: PERSON.githubLabel, href: PERSON.github },
];

// [qa_bank: notice_period, relocation]
export const CONTACT_SECTION = {
  heading: "Connect",
  intro: `Looking for Java and Spring Boot backend roles, and selected freelance projects. Open to ${PERSON.openTo}.`,
  notice: `Notice period: ${PERSON.noticePeriod}.`,
};

// UI labels for the contact form, not claims
export const CONTACT_FORM = {
  label: "Send a message",
  name: "Your name",
  email: "Your email",
  message: "Role or project scope",
  send: "Send message",
  sending: "Sending…",
  sentHeading: "Message sent",
  sentBody: "Thanks for writing. I'll reply to the email address you gave.",
  sendAnother: "Send another message",
  error: "The message couldn't be sent. Please try again, or email me at",
};

// ==========================================
// UI labels, not claims
// ==========================================
export const COMMAND_PALETTE = {
  open: "Open command palette (Ctrl+K)",
  shortcut: "Ctrl+K",
  label: "Command palette",
  placeholder: "Type a command: work, projects, cv...",
  empty: "No matching command",
  hint: "↑/↓ to move, Enter to run, Esc to close",
  footerHint: "Press Ctrl+K for the command palette",
};
