/**
 * portfolioData.ts
 * ----------------
 * Single source of truth for all site content.
 * Edit anything here — the components just render it.
 */

export type Tone = "clay" | "sage" | "butter" | "dusk" | "blush" | "neutral";

/** Landing page (the interactive ring intro at "/") */
export const intro = {
  title: "JOVIN",
  tagline: "drag · scroll · spin",
  enterLabel: "come on in →",
  skipLabel: "skip intro",
  /**
   * Images on the rings. Leave empty to auto-load warm-toned
   * placeholders; replace with your own paths later, e.g.
   * ["/ring/paris.jpg", "/ring/run.jpg", ...] (put files in /public/ring).
   * The scene uses up to 72 images (12 + 24 + 36 per ring).
   */
  images: [] as string[],
};

export const profile = {
  name: "Jovin Sivakumar",
  headline: "I build the systems that help early-stage teams decide faster.",
  subheadline:
    "Computer Science engineer with a Master in Management from Berkeley Haas and EDHEC. I sit between customers, data and product, translating each into a language the others can act on.",
  statusChips: [
    { label: "Based in San Francisco", emoji: "📍" },
    { label: "UC Berkeley Haas", emoji: "🎓" },
    { label: "Customer Success + Ops", emoji: "🧭" },
    { label: "AI workflows", emoji: "✨" },
    { label: "Open to startup roles", emoji: "🚀" },
  ],
  links: {
    resume: "/resume.pdf", // drop your resume in /public
    linkedin: "https://www.linkedin.com/in/jovinks",
    github: "https://github.com/jovinks18",
    substack: "https://jovinks.substack.com",
    email: "mailto:jovin.sivakumar@berkeley.edu",
  },
  currentlyExploring: [
    "AI-native CS workflows",
    "Voice-of-customer pipelines",
    "Product ops at seed-stage",
  ],
  nowPlaying: "house sets & long runs along the Embarcadero",
  cities: ["Paris", "Seoul", "Berkeley", "San Francisco"],
};

export const about = {
  title: "Personal OS",
  kicker: "about",
  intro:
    "Grew up in code, then got curious about how companies actually work. Studied across Paris, Seoul, and Berkeley. Now I'm interested in the messy middle between users, data, product, and operations.",
  cards: [
    {
      emoji: "👾",
      title: "grew up in code",
      body: "CS engineering first. I still think in systems, schemas, and edge cases.",
      tone: "dusk" as Tone,
    },
    {
      emoji: "🏢",
      title: "got curious about companies",
      body: "Why do good products still frustrate customers? Followed that question into business school.",
      tone: "butter" as Tone,
    },
    {
      emoji: "🌍",
      title: "studied across three continents",
      body: "Paris, Seoul, and Berkeley — different markets, same human problems.",
      tone: "sage" as Tone,
    },
    {
      emoji: "🔁",
      title: "now: the messy middle",
      body: "Building around customer signals, product feedback, and AI workflows.",
      tone: "clay" as Tone,
    },
  ],
};

export const experience = {
  title: "Where I've worked",
  kicker: "experience",
  items: [
    {
      company: "Legali AI",
      role: "Chief of Staff — Product & Operations",
      emoji: "⚖️",
      tone: "clay" as Tone,
      slug: "legali-ai",
      logo: "/nav/legali.png",
      dates: "May 2026–Present",
      period: "May 2026–Present · San Francisco, CA",
      summary: "7,000+ users · 2 AI pilots · 30% fewer follow-up delays",
      about:
        "Legali AI (StartX S26) is a Berkeley SkyDeck legaltech startup building AI-powered legal support for survivors. As Chief of Staff, I work across product, operations, and customer rollout—turning founder priorities and user feedback into shipped improvements, clearer ownership, and repeatable operating systems.",
      tags: [
        "Chief of Staff",
        "OKRs",
        "Recruiting",
        "Product",
        "Operations",
        "Customer Rollout",
        "Automation",
        "AI",
        "Claude + MCP",
        "n8n",
        "Legaltech",
      ],
      details: [
        "Ran the company's weekly operating cadence across Product, Engineering, Support, and customer-facing work, coordinating priorities, dependencies, risks, and blockers across 10+ contributors.",
        "Led rollout, onboarding, and ongoing support for two AI pilots across three accounts, reaching 20+ weekly active users.",
        "Built the Voice-of-Customer process that converted recurring user issues into prioritized product requirements and shipped improvements.",
        "Redesigned four recurring workflows and automated triage, ownership, escalation, and handoffs using Make and n8n.",
        "Translated founder priorities into clear owners, deadlines, decision points, and cross-functional execution plans.",
        "Led company-wide goal-setting and weekly KPI reviews, and owned customer escalations.",
        "Built Legali's agentic recruiting engine, screening 2,000+ applicants against role-specific rubrics for hiring-team review and supporting team growth to 20+ contributors.",
        "Wrote Legali's first implementation playbook and standardized onboarding across 20+ white-label deployments of Lea.",
        "Used Claude with MCP to check live project dependencies, with n8n routing blockers and flagging overdue decisions.",
      ],
      impact: [
        "Raised quarterly OKR attainment from 0.3 to 0.5 and freed 20+ founder hours per week.",
        "Shipped 50+ improvements across two AI products as the combined user base grew from 2,000 to 7,000+.",
        "Cut partner rollout from four weeks to 10 days.",
        "Helped scale the AI product to 7,000+ users through rollout, feedback loops, and continuous product iteration.",
        "Reduced unresolved customer follow-up delays by 30% through clearer ownership and automated escalation.",
        "Shipped three product improvements from customer signal through requirements and release.",
        "Reduced learning-module completion time from 15–20 minutes to 5–7 minutes while preserving the core content.",
        "Reduced founder involvement in recurring coordination by owning weekly planning, status reporting, and blocker follow-up.",
      ],
    },
    {
      company: "AB InBev Europe",
      role: "Data Analyst · BI Product Owner",
      emoji: "📊",
      tone: "dusk" as Tone,
      slug: "ab-inbev",
      logo: "/nav/abinbev-mark.svg",
      dates: "Feb 2025–May 2025",
      period: "Feb 2025–May 2025 · Prague, Czechia",
      summary: "30+ users · 6 markets · 20+ reporting hours saved/month",
      about:
        "On AB InBev Europe's logistics team, I owned BI products used by operators across six markets—from stakeholder discovery and data validation through rollout and adoption.",
      tags: ["Power BI", "SQL", "Python", "Excel", "KPI Dashboards", "Forecasting", "Data Governance", "Logistics"],
      details: [
        "Owned the Stock Age Index BI product end to end: requirements, data modeling, dashboard development, validation, rollout, and adoption.",
        "Interviewed stakeholders across eight teams to identify reporting bottlenecks and prioritize the product roadmap.",
        "Built recurring Power BI and SQL reporting used by 30+ logistics operators for weekly decisions.",
        "Automated Python extraction, reconciliation, and validation workflows that replaced manual spreadsheet work.",
        "Surfaced expiry risk across 300+ SKUs and translated findings into leadership-ready updates.",
        "Ran SKU-level analysis of historical sales and forecast errors for the Canary Islands market.",
        "Reported directly to the Zone Director and led self-service analytics enablement, standardizing dashboard metrics across markets.",
      ],
      impact: [
        "Saved more than 20 hours of manual reporting per month.",
        "Reduced manual data corrections by 50%.",
        "Delivered shared KPI visibility to 30+ users across six European markets.",
        "Enabled country teams and the Zone Director to identify stock-age risk earlier.",
        "Improved demand forecast accuracy in the Canary Islands by 8 percentage points.",
        "Restored 100% of critical reporting for 8 business teams within 3 hours by diagnosing cross-system failures and resolving upstream dependencies.",
      ],
    },
    {
      company: "Maki People",
      role: "Customer Success",
      emoji: "🤝",
      tone: "sage" as Tone,
      slug: "maki-people",
      logo: "/nav/maki-mark.svg",
      dates: "Jul 2024–Jan 2025",
      period: "Jul 2024–Jan 2025 · Paris, France",
      summary: "7 enterprise accounts · 95% on-time go-live · 6 product improvements",
      about:
        "Maki People is a Series A HR-tech SaaS company. I managed onboarding and adoption across seven enterprise accounts while connecting customer friction with Product and Engineering priorities.",
      tags: ["Customer Success", "Onboarding", "Activation", "Retention", "QBRs", "Intercom", "Voice of Customer", "HR Tech"],
      details: [
        "Managed onboarding and activation across seven enterprise accounts through go-live.",
        "Built implementation plans, tracked milestones and risks, and maintained a 95% on-time onboarding rate.",
        "Trained 20+ users and created walkthroughs, FAQs, onboarding playbooks, and reusable enablement materials.",
        "Ran Voice-of-Customer reviews and connected support conversations and usage data to product requirements.",
        "Supported renewals and multi-country expansion through adoption reporting, QBR preparation, and customer follow-up.",
        "Partnered with HR leaders in quarterly business reviews to turn usage data and customer outcomes into account success plans and product priorities.",
        "Built a customer feedback tagging system in Intercom to surface recurring issues for Product.",
        "Redesigned the activation steps where users stalled after finding a 30% drop-off in the onboarding funnel.",
      ],
      impact: [
        "Maintained 95% on-time go-live across seven enterprise accounts.",
        "Reduced repeat support requests by 40%.",
        "Improved NPS by two points after identifying a 30% onboarding drop-off and driving fixes.",
        "Influenced six product improvements using customer conversations and usage analysis.",
        "Reduced customer handoff gaps by 40% through clearer ownership and standardized playbooks.",
        "Advanced 5 renewal and expansion opportunities through QBRs and account success plans.",
        "Cut onboarding time by 15% by redesigning the activation funnel.",
      ],
    },
    {
      company: "DRC Group",
      role: "Director - Operations",
      emoji: "🍃",
      tone: "sage" as Tone,
      slug: "drc-group",
      logo: "", // no logo file yet, so it shows a monogram
      dates: "Jul 2022–Aug 2023",
      period: "Jul 2022–Aug 2023 · The Nilgiris, India",
      summary: "20% shorter time to sale · ₹195/kg average price · 80-person workforce",
      about:
        "DRC Group manages two tea factories in Ooty, Tamil Nadu, alongside agriculture and floriculture. I ran operations for the tea factories straight out of graduation.",
      tags: [
        "Operations",
        "Distribution Partnerships",
        "Logistics",
        "Auction Sales",
        "Budgeting",
        "Working Capital",
        "Compliance",
        "Workforce Planning",
        "Team Leadership",
      ],
      details: [
        "Onboarded three interstate distribution partners and coordinated logistics.",
        "Managed Coonoor auction sales for 70% of estate output and oversaw monthly production of finished tea.",
        "Owned budgeting, seasonal working capital, and audit preparation for a ₹5–8 crore annual revenue business.",
        "Coordinated workforce planning, labor allocation, and grievance resolution across an 80-person estate workforce, directly leading a 20-person farm and factory team within it.",
      ],
      impact: [
        "Reduced time to sale by 20% through three new interstate distribution partners, improving seasonal working capital management.",
        "Achieved an average realized price of ₹195/kg on Coonoor auction sales.",
        "Oversaw production of 40,000–60,000 kg of finished tea per month.",
        "Maintained regulatory compliance with zero penalties.",
      ],
    },
    {
      company: "Zolostays",
      role: "Product Intern",
      emoji: "🏠",
      tone: "blush" as Tone,
      slug: "zolostays",
      logo: "", // no logo file yet — shows a monogram. Drop one in /public/nav and set the path.
      dates: "Oct 2021–Mar 2022",
      period: "Oct 2021–Mar 2022 · Bengaluru, India",
      summary: "20+ customer signals · 3 prioritized conversion blockers",
      about:
        "Zolostays is one of India's largest managed co-living marketplaces. As a Product Intern in Bengaluru, I worked on product discovery across the discovery-to-booking journey.",
      tags: ["Product Discovery", "Marketplace Ops", "User Research", "Journey Mapping"],
      details: [
        "Mapped the discovery-to-booking journey across users, properties, and cities.",
        "Investigated conversion friction at each step of the funnel, from search to booking.",
        "Synthesized resident feedback into actionable product-discovery insights.",
      ],
      impact: [
        "Audited the full discovery-to-booking funnel and flagged the top 3 conversion blockers, giving the product team a prioritized fix list.",
        "Synthesized 20+ pieces of resident feedback into a ranked discovery backlog the team could act on.",
      ],
    },
  ],
};

/* PROJECT STRUCTURE — each card reads as: what it is (description) →
   the outcome (impact) → the stack (tools) → links (github / live).
   `impact` is the one line recruiters scan for. `github` is the repo;
   leave `live` empty if there's no deployed demo. */
export type Project = {
  name: string;
  /** URL of the detail page: /projects/<slug>. */
  slug: string;
  /** "Why I built it" on the detail page. */
  why?: string;
  /** "How it works" steps on the detail page. */
  how?: string[];
  emoji: string;
  tone: Tone;
  description: string;
  impact: string;
  /** Optional extra outcome lines, shown on the detail page. */
  highlights?: string[];
  tools: string[];
  /** Leave both empty for projects with no public link. */
  github: string;
  live: string;
};

export const projects = {
  title: "Things I've built",
  kicker: "projects",
  // GitHub URLs point to the matching public repositories on jovinks18.
  // Add `live:` if a project has a deployed demo.
  items: [
    {
      name: "Linea",
      slug: "linea",
      why: "Post-sales teams want AI help, but an agent acting on customer accounts without guardrails is a liability. Linea tests a narrower contract: the model proposes, policy decides, deterministic code executes, and a human supervises. Autonomy is earned per action type, not granted to \"the agent\" as a whole.",
      how: [
        "A customer message becomes a support case; deterministic triage spots blockers, urgency, and account-health impact.",
        "Proposed actions (CSM tasks, product signals, health updates) run through an autonomy policy keyed by action type and account segment.",
        "Verified accounts auto-execute the allowed actions; unknown accounts hold for human review.",
        "Every executed, suggested, skipped, or failed action lands in an audit log, and an offline golden-set eval scores whether autonomy should grow.",
      ],
      emoji: "🛰️",
      tone: "dusk" as Tone,
      description:
        "An open-source AI post-sales command center that turns customer conversations into support cases, onboarding tasks, product signals, and account-health updates.",
      impact: "Safe-by-design: models only propose validated, structured plans; deterministic code executes via a transaction-safe action log.",
      highlights: [
        "A governance layer lets the AI earn autonomy action by action: sign-off is required to expand its permissions, and they are pulled back automatically when performance slips.",
        "Benchmarked an LLM against rule-based triage. Rules caught every churn, outage, and SLA escalation, so they own high-stakes decisions while Linea proposes actions for human review.",
      ],
      tools: ["Next.js", "TypeScript", "PostgreSQL", "Ollama", "n8n"],
      github: "https://github.com/jovinks18/linea",
      live: "",
    },
    {
      name: "Donna",
      slug: "donna",
      why: "To find out which matching criteria actually work, with real people rather than guesses.",
      how: [
        "Structured screening for every applicant.",
        "Manual compatibility reviews before each match.",
      ],
      emoji: "💌",
      tone: "blush" as Tone,
      description:
        "A private matchmaking platform: structured applicant screening plus manual compatibility reviews to test which matching criteria actually work.",
      impact: "Launched a pilot that onboarded 800+ people and arranged 50+ dates.",
      tools: ["Applicant screening", "Matching ops"],
      github: "",
      live: "",
    },
    {
      name: "RavenStack CS Analysis",
      slug: "ravenstack-cs-analysis",
      why: "Most churn projects are data-science exercises in a customer-success costume. This one answers the question a VP of Customer Success asks on a Monday: how much of $11.8M ARR across 500 accounts is at risk in the next 90 days, why customers leave, and what the CS team should do about it.",
      how: [
        "Joined 5 raw tables (accounts, subscriptions, usage, tickets, churn events) into one account-level view.",
        "Designed a weighted green / yellow / red health score before looking at outcomes, then stress-tested it against real churn.",
        "When the score showed weak lift, diagnosed why instead of tuning weights, and split churn into what CS can fix versus only influence.",
        "Shipped four deliverables: a one-page exec summary, a health framework, a QBR deck, and a CS operating-model recommendation.",
      ],
      emoji: "📊",
      tone: "clay" as Tone,
      description:
        "A Customer Success operating framework on synthetic B2B SaaS churn data — exec summary, health framework, a real QBR deck, and a CS operating-model recommendation.",
      impact: "Found 85% of churned ARR was product/pricing-driven and a 79% reactivation rate was the most underused signal.",
      tools: ["Python", "pandas", "Jupyter"],
      github: "https://github.com/jovinks18/ravenstack-cs-analysis",
      live: "",
    },
    {
      name: "LocalOps Agent Swarm",
      slug: "localops-agent-swarm",
      why: "Instead of digging through folders or writing one-off scripts, describe the goal in plain English, and keep everything on your own machine with no cloud calls or token costs.",
      how: [
        "A planner agent (Qwen 2.5) breaks the goal into an ordered, type-safe JSON plan.",
        "An executor agent (Llama 3.2) turns each step into terminal commands or Python, respecting OS path constraints.",
        "A sandboxed Python subprocess runs the code, streams the output, and stops anything that runs past 10 seconds.",
      ],
      emoji: "🤖",
      tone: "sage" as Tone,
      description:
        "An offline, fully-local autonomous agent engine that turns plain-English goals into native OS commands and Python, run in a sandboxed subprocess with a guardrail timeout.",
      impact: "Planner/executor multi-agent split with type-safe execution plans and runtime safety boundaries — no cloud, no token cost.",
      tools: ["FastAPI", "Streamlit", "Ollama", "Qwen 2.5", "Llama 3.2"],
      github: "https://github.com/jovinks18/localops-agent-swarm",
      live: "",
    },
    {
      name: "vocal-pantry",
      slug: "vocal-pantry",
      why: "Finding a table should feel like a conversation, not a form. The assistant is framed around the numbers that matter for booking: conversion and time-to-book.",
      how: [
        "Speak or type a request; Whisper transcribes voice input.",
        "A first model call with tools enabled searches 30 SF restaurants and makes reservations through a FastAPI backend.",
        "A second call with tools disabled writes the reply, so the answer only reflects real results; OpenAI TTS reads it aloud.",
        "A live agent-trace panel shows every step.",
      ],
      emoji: "🍽️",
      tone: "butter" as Tone,
      description:
        "A voice-forward conversational AI for restaurant discovery and table booking in SF, with a full Whisper-in / OpenAI-TTS-out voice loop and a live agent-trace panel.",
      impact: "Two-pass function-calling pipeline with anti-hallucination guardrails, framed around conversion and time-to-book.",
      tools: ["GPT-4o", "FastAPI", "Streamlit", "Whisper"],
      github: "https://github.com/jovinks18/vocal-pantry",
      live: "",
    },
    {
      name: "VisionAudit AI",
      slug: "visionaudit-ai",
      why: "Manual visual inspection suffers from fatigue and high overhead. VisionAudit aims for consistent, objective checks against a written audit spec, with output a business system can use.",
      how: [
        "Auditors set the criteria in plain language, for example \"check for 2mm surface scratches\".",
        "GPT-4o Vision inspects the image and flags defects as Minor, Major, or Critical.",
        "A confidence score decides when a human needs to look.",
        "Results come out as structured JSON for ERP and supply-chain systems.",
      ],
      emoji: "🔍",
      tone: "dusk" as Tone,
      description:
        "An automated industrial visual QA system using GPT-4o Vision to detect product defects, score confidence, categorize risk, and output structured JSON reports for ERP use.",
      impact: "Replaces fatigue-prone manual inspection with objective analysis and confidence thresholds that decide when a human is needed.",
      tools: ["GPT-4o Vision", "Python", "Streamlit"],
      github: "https://github.com/jovinks18/VisionAudit-AI",
      live: "",
    },
    {
      name: "UniMeet",
      slug: "unimeet",
      why: "On campus, plans die in the gap between \"I'm free\" and \"let's hang out\". UniMeet makes being free visible and turns it into a plan fast.",
      how: [
        "Toggle \"free to hang out\"; a last-seen heartbeat drives live presence.",
        "Bidirectional friendships share plans instantly between connected people.",
        "A plan form with date, time, and Google Places location; gpt-4o-mini writes the event description.",
        "Supabase auth and row-level security, plus squads and campus events.",
      ],
      emoji: "🎓",
      tone: "blush" as Tone,
      description:
        "A campus social app with 'free to hang out' status, live presence, bidirectional friendships, AI-generated event descriptions, squads, and events.",
      impact: "Bridges 'I'm free' and 'let's hang out' — built on Supabase auth + row-level security and real-time presence.",
      tools: ["React", "TypeScript", "Vite", "Supabase", "OpenAI"],
      github: "https://github.com/jovinks18/unimeet-app",
      live: "",
    },
    {
      name: "minify-context (mcx)",
      slug: "minify-context",
      why: "LLMs cost more, slow down, and lose focus as prompts grow, and logs, JSON, and code are full of whitespace, repeated arrays, and comments. mcx cuts the bloat but keeps the structure the model needs.",
      how: [
        "JSON: a custom walker keeps the first and last item of long arrays and notes how many were cut, so the schema shape survives.",
        "Logs: trims lines and drops empty noise.",
        "Code: strips comments and formatting to leave dense logic.",
        "Plain Node.js ES modules with zero npm dependencies.",
      ],
      emoji: "🗜️",
      tone: "sage" as Tone,
      description:
        "A zero-dependency Node.js CLI that compresses JSON, logs, and code before pasting into LLM context windows — ~60%+ token savings while preserving schema shape.",
      impact: "Structure-preserving compression (custom JSON walker, comment stripping) to cut token cost and prevent context dilution.",
      tools: ["Node.js", "ES Modules"],
      github: "https://github.com/jovinks18/minify-context",
      live: "",
    },
    {
      name: "local-schema-compiler",
      slug: "local-schema-compiler",
      why: "Turning messy text into clean data usually means sending it to a cloud LLM. This keeps it private and free by running everything on local hardware.",
      how: [
        "Paste chat logs, resumes, or emails into a Streamlit portal.",
        "A FastAPI gateway passes the text to Instructor + Pydantic, backed by Llama 3.2 on Ollama.",
        "The output is JSON validated against a schema, ready to use.",
      ],
      emoji: "🧩",
      tone: "clay" as Tone,
      description:
        "An offline structured-data extraction engine that turns messy text — chat logs, resumes, emails — into schema-validated JSON, entirely locally.",
      impact: "Schema-validated outputs with Instructor + Pydantic and 100% data privacy, with zero cloud token cost.",
      tools: ["FastAPI", "Streamlit", "Instructor", "Pydantic", "Ollama"],
      github: "https://github.com/jovinks18/local-schema-compiler",
      live: "",
    },
    {
      name: "vocal-mind",
      slug: "vocal-mind",
      how: [
        "Records audio in the browser with the Web Audio API.",
        "GPT-4o-mini in JSON mode returns a category, summary, and urgency for each note.",
      ],
      emoji: "🎙️",
      tone: "butter" as Tone,
      description:
        "A voice-memo app that turns raw audio into structured intelligence — categorizing, summarizing, and assessing the urgency of spoken notes.",
      impact: "Web Audio capture + OpenAI JSON mode for reliable structured output.",
      tools: ["Next.js", "GPT-4o-mini", "Web Audio API", "Tailwind"],
      github: "https://github.com/jovinks18/vocal-mind",
      live: "",
    },
    {
      name: "my-dash",
      slug: "my-dash",
      why: "Too many tabs for too few things. One focused place for key metrics and quick actions.",
      emoji: "🪟",
      tone: "dusk" as Tone,
      description:
        "A minimalist personal productivity dashboard that centralizes key metrics and quick-actions to reduce tab clutter.",
      impact: "A single high-focus control center with a glassmorphism aesthetic.",
      tools: ["Next.js", "React", "CSS Modules"],
      github: "https://github.com/jovinks18/my-dash",
      live: "",
    },
  ] as Project[],
};

/* Cinematic Education panel. Logos load from Clearbit's logo service by
   domain; if a logo fails to load, the school name shows instead. To use
   your own logo, drop a file in /public and point `logo` at it (e.g.
   "/logos/berkeley.png"). */
export const educationCards = [
  {
    school: "UC Berkeley Haas",
    classYear: "Class of '26",
    logo: "/nav/Berkeley_Haas_wordmark.svg.png",
  },
  {
    school: "Sungkyunkwan GSB",
    classYear: "Class of '25",
    logo: "/nav/skku.jpeg",
  },
  {
    school: "EDHEC Business School",
    classYear: "Class of '26",
    logo: "/nav/Logo-EDHEC-1.png",
  },
];

export const tools = {
  title: "The toolbox",
  kicker: "tools & stack",
  blurb: "The stuff open in my tabs on any given Tuesday.",
  groups: [
    {
      label: "Data & BI",
      emoji: "📈",
      tone: "dusk" as Tone,
      items: ["SQL", "Python", "Power BI", "Tableau", "Excel", "Looker Studio"],
    },
    {
      label: "Customer & Ops",
      emoji: "🧭",
      tone: "clay" as Tone,
      items: ["Intercom", "HubSpot", "Airtable", "Notion", "Jira", "Linear"],
    },
    {
      label: "AI & Automation",
      emoji: "✨",
      tone: "butter" as Tone,
      items: [
        "Claude",
        "Claude Code",
        "Codex",
        "MCP",
        "ChatGPT",
        "n8n",
        "Zapier",
        "Power Automate",
        "Cursor",
        "LLM workflows",
      ],
    },
    {
      label: "Product & Design",
      emoji: "🖍️",
      tone: "blush" as Tone,
      items: ["Figma", "Miro", "Canva", "Gamma", "Framer"],
    },
    {
      label: "Engineering-lite",
      emoji: "🔧",
      tone: "sage" as Tone,
      items: ["TypeScript", "Next.js", "PostgreSQL", "GitHub", "REST APIs", "JSON", "FastAPI", "Docker"],
    },
  ],
};

export const notes = {
  title: "Notes to self",
  kicker: "learnings",
  items: [
    {
      text: "Customer feedback is only useful when it becomes a product or process decision.",
      tone: "clay" as Tone,
    },
    {
      text: "Good operations are invisible when they work.",
      tone: "sage" as Tone,
    },
    {
      text: "The best dashboards reduce follow-up, not just reporting time.",
      tone: "dusk" as Tone,
    },
    {
      text: "AI tools are most useful when they remove repeated coordination work.",
      tone: "butter" as Tone,
    },
    {
      text: "I like roles where ambiguity turns into structure.",
      tone: "blush" as Tone,
    },
  ],
};

export const personal = {
  title: "Away from the dashboard",
  kicker: "offline",
  items: [
    { emoji: "🏃", label: "Running", note: "long & slow, ideally near water" },
    { emoji: "🌸", label: "Perfumery", note: "amber accords, niche houses" },
    { emoji: "⚪", label: "Real Madrid", note: "hala madrid, no notes" },
    { emoji: "🍳", label: "Cooking", note: "mise en place is just ops" },
    { emoji: "🎧", label: "House music", note: "deep, melodic, 122 bpm" },
    { emoji: "🗺️", label: "System design", note: "I diagram for fun, sorry" },
  ],
  citiesCard: {
    title: "Cities I've lived & studied in",
    cities: [
      { name: "Paris", flag: "🇫🇷", note: "EDHEC" },
      { name: "Seoul", flag: "🇰🇷", note: "SKKU" },
      { name: "Berkeley", flag: "🇺🇸", note: "Haas" },
      { name: "San Francisco", flag: "🌉", note: "now" },
    ],
  },
};

export const education = {
  title: "Education",
  kicker: "the study map",
  items: [
    {
      school: "UC Berkeley Haas",
      degree: "Master in Management, Global Economic Transformation in Technology (joint with EDHEC) · June 2026",
      location: "Berkeley, USA",
      flag: "🇺🇸",
      tone: "butter" as Tone,
    },
    {
      school: "EDHEC Business School",
      degree: "Master in Management",
      location: "Paris, France",
      flag: "🇫🇷",
      tone: "dusk" as Tone,
    },
    {
      school: "SKKU GSB",
      degree: "Global Business",
      location: "Seoul, South Korea",
      flag: "🇰🇷",
      tone: "blush" as Tone,
    },
    {
      school: "Lovely Professional University",
      degree: "B.Tech, Computer Science Engineering · Aug 2022",
      location: "Punjab, India",
      flag: "🇮🇳",
      tone: "sage" as Tone,
    },
  ],
};

/**
 * Education timeline for /education, oldest first. Each stop moves the map:
 * `countries` (ISO 3166 alpha-3) light up, `cities` get pins, and the route
 * runs through every city in order.
 */
export type StudyStop = {
  years: string;
  place: string;
  summary: string;
  schools: { school: string; program: string; city: string }[];
  countries: string[];
  cities: { name: string; location: [number, number] }[];
};

export const educationTimeline: StudyStop[] = [
  {
    years: "2018–2022",
    place: "Punjab, India",
    summary: "Studied Computer Science.",
    schools: [
      {
        school: "Lovely Professional University",
        program: "B.Tech, Computer Science Engineering",
        city: "Punjab, India",
      },
    ],
    countries: ["IND"],
    cities: [{ name: "Punjab", location: [31.25, 75.7] }],
  },
  {
    years: "2023",
    place: "Paris and Seoul",
    summary: "First year of the Master in Management, split between Paris and Seoul.",
    schools: [
      { school: "EDHEC Business School", program: "Master in Management", city: "Paris, France" },
      { school: "SKKU GSB", program: "Global Business", city: "Seoul, South Korea" },
    ],
    countries: ["FRA", "KOR"],
    cities: [
      { name: "Paris", location: [48.86, 2.35] },
      { name: "Seoul", location: [37.57, 126.98] },
    ],
  },
  {
    years: "2025–2026",
    place: "Berkeley, California",
    summary:
      "Master in Management, Global Economic Transformation in Technology, run jointly with EDHEC. Graduated June 2026.",
    schools: [
      {
        school: "UC Berkeley Haas",
        program: "Master in Management, Global Economic Transformation in Technology",
        city: "Berkeley, USA",
      },
    ],
    countries: ["USA"],
    cities: [{ name: "Berkeley", location: [37.87, -122.26] }],
  },
];

export type Song = {
  /** YouTube video id: the part after "v=" in a youtube.com or music.youtube.com link. */
  id: string;
  title: string;
  artist: string;
  /** Optional cover image; defaults to the video's YouTube thumbnail. */
  cover?: string;
};

/* Music tile on the homepage: a small player for a hand-picked playlist.
   It plays through YouTube's embedded player (free, no API key), so the
   music keeps going while visitors move between pages.
   To add a song, copy its link from YouTube Music, take the id after "v="
   and add a line below. Videos whose owners turned off embedding are skipped. */
export const music: { playlist: Song[] } = {
  playlist: [
    { id: "a5uQMwRMHcs", title: "Instant Crush", artist: "Daft Punk ft. Julian Casablancas" },
  ],
};

export type LifeUpdateTag = "Life" | "Work" | "Move" | "Writing" | "Build" | "Travel";

export type LifeUpdate = {
  /** "YYYY-MM" or "YYYY-MM-DD". Newest entries are shown first automatically. */
  date: string;
  tag: LifeUpdateTag;
  title: string;
  body?: string;
  emoji?: string;
  link?: { label: string; href: string };
};

/**
 * Life updates — a running changelog. To post a new one, add an object to
 * this list (order doesn't matter; it's sorted by date).
 */
export const lifeUpdates: LifeUpdate[] = [
  {
    date: "2026-06",
    tag: "Life",
    emoji: "🎓",
    title: "Graduated from Berkeley Haas",
    body: "Master in Management, Global Economic Transformation in Technology, run jointly with EDHEC.",
  },
  {
    date: "2026-05",
    tag: "Work",
    emoji: "⚖️",
    title: "Joined Legali AI as Chief of Staff",
    body: "Product and operations at an early-stage legal AI startup in San Francisco.",
    link: { label: "Read the role", href: "/work/legali-ai" },
  },
  {
    date: "2025-02",
    tag: "Move",
    emoji: "🇨🇿",
    title: "Moved to Prague",
    body: "Data analyst work with AB InBev Europe.",
    link: { label: "Read the role", href: "/work/ab-inbev" },
  },
  {
    date: "2024-07",
    tag: "Move",
    emoji: "🇫🇷",
    title: "Moved to Paris",
    body: "Customer success at Maki People.",
    link: { label: "Read the role", href: "/work/maki-people" },
  },
];

export const contact = {
  title: "Say hi",
  kicker: "contact",
  message:
    "Currently exploring customer success, operations, and AI startup roles in San Francisco. Happy to chat about customer problems, workflows, product ops, and early-stage teams.",
  links: [
    { label: "Email", href: "mailto:jovin.sivakumar@berkeley.edu", emoji: "✉️" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jovinks",
      emoji: "💼",
    },
    { label: "GitHub", href: "https://github.com/jovinks18", emoji: "🐙" },
    { label: "Substack", href: "https://jovinks.substack.com", emoji: "✍️" },
    { label: "Resume", href: "/resume.pdf", emoji: "📄" },
  ],
};

/* Where you live now: the city and clock shown in the nav and intro tile. */
export const places = {
  home: { city: "San Francisco", timeZone: "America/Los_Angeles" },
};
