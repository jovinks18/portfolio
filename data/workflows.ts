/* Ops workflows shown on /workflows. Each one reads: the problem it fixes,
   how it works, a flow of tools (Trigger → AI step → Action → Output), and
   what changes for the person using it. Tool logos come from
   components/bento/ToolLogo.tsx. */

export type ToolId =
  | "granola"
  | "openai"
  | "claude"
  | "gmail"
  | "slack"
  | "notion"
  | "airtable"
  | "hubspot"
  | "clay"
  | "linear"
  | "n8n"
  | "zapier"
  | "docusign"
  | "linkedin";

export type StageRole = "Trigger" | "AI step" | "Action" | "Output";

export type Stage = {
  role: StageRole;
  tools: ToolId[];
  /** How several tools in one stage relate: "or" = either one, "+" = both. */
  join?: "or" | "+";
};

export type Workflow = {
  title: string;
  fixes: string;
  how: string;
  flow: Stage[];
  result: string;
};

export const workflows: Workflow[] = [
  {
    title: "Inbox to action",
    fixes: "Important asks get buried in email.",
    how: "AI tags each email as a decision, intro, follow-up or FYI, turns every ask into a task, and drafts a reply for you to approve.",
    flow: [
      { role: "Trigger", tools: ["gmail"] },
      { role: "AI step", tools: ["openai", "claude"], join: "or" },
      { role: "Output", tools: ["linear", "notion"], join: "or" },
    ],
    result: "You open a short list of asks and ready-to-send drafts instead of digging through threads.",
  },
  {
    title: "Meeting to commitments",
    fixes: "“Who was doing that?” after every call.",
    how: "Granola notes become action items with an owner and a due date, and a weekly “who owes what” digest goes to the team.",
    flow: [
      { role: "Trigger", tools: ["granola"] },
      { role: "AI step", tools: ["openai"] },
      { role: "Action", tools: ["airtable"] },
      { role: "Output", tools: ["slack"] },
    ],
    result: "Every action from a call has an owner and a date, and nobody has to chase it from memory.",
  },
  {
    title: "Lead and contact autopilot",
    fixes: "Leads go cold while they wait for a reply.",
    how: "Enrich each lead, score how well they fit, draft a personal first note, schedule follow-up nudges, and log every reply.",
    flow: [
      { role: "Trigger", tools: ["clay"] },
      { role: "AI step", tools: ["openai"] },
      { role: "Action", tools: ["hubspot"] },
      { role: "Output", tools: ["gmail"] },
    ],
    result: "Each good lead gets a timely, personal note and follow-ups without you tracking them by hand.",
  },
  {
    title: "Monday auto-brief",
    fixes: "Status meetings eat the week.",
    how: "Every Monday, metrics, open tasks and blockers are pulled into one short brief and posted for the team.",
    flow: [
      { role: "Trigger", tools: ["airtable", "linear"], join: "+" },
      { role: "AI step", tools: ["openai"] },
      { role: "Output", tools: ["slack"] },
    ],
    result: "The team reads one page on Monday instead of sitting through a status meeting.",
  },
  {
    title: "Decision log",
    fixes: "Teams re-debate things that were already decided.",
    how: "Tag a thread when a decision is made; the decision, its context and its owner are saved to a searchable page.",
    flow: [
      { role: "Trigger", tools: ["slack"] },
      { role: "Output", tools: ["notion"] },
    ],
    result: "When the question comes back, you share a link to the decision instead of arguing it again.",
  },
  {
    title: "Applicant screener with a built-in task",
    fixes: "Sorting applications by hand.",
    how: "Each applicant is emailed a short task, their answers are scored against the role, and the strongest are flagged.",
    flow: [
      { role: "Trigger", tools: ["airtable"] },
      { role: "Action", tools: ["gmail"] },
      { role: "AI step", tools: ["openai"] },
      { role: "Output", tools: ["airtable"] },
    ],
    result: "You start with the strongest applicants, with their task answers right next to them.",
  },
  {
    title: "Customer health radar",
    fixes: "Churn that comes as a surprise.",
    how: "Usage, support tickets and sentiment roll up into a red, yellow or green score, and the account owner is pinged when it drops.",
    flow: [
      { role: "Trigger", tools: ["hubspot", "airtable"], join: "+" },
      { role: "AI step", tools: ["openai"] },
      { role: "Output", tools: ["slack"] },
    ],
    result: "Account owners hear about risk while there is still time to act.",
  },
  {
    title: "Warm-intro finder",
    fixes: "Cold outreach gets ignored.",
    how: "Match your network against a target list, rank the best path to each person, and draft the intro ask.",
    flow: [
      { role: "Trigger", tools: ["linkedin"] },
      { role: "Action", tools: ["clay"] },
      { role: "AI step", tools: ["openai"] },
      { role: "Output", tools: ["gmail"] },
    ],
    result: "You reach people through someone who knows them, with the ask already written.",
  },
  {
    title: "Spend and renewal watchdog",
    fixes: "Forgotten subscriptions and duplicate bills.",
    how: "Invoices are read from email, duplicates are flagged, and an alert goes out 30 days before each renewal.",
    flow: [
      { role: "Trigger", tools: ["gmail"] },
      { role: "AI step", tools: ["openai"] },
      { role: "Action", tools: ["airtable"] },
      { role: "Output", tools: ["slack"] },
    ],
    result: "No renewal sneaks up on you, and duplicate charges get caught before they repeat.",
  },
  {
    title: "Onboarding in a box",
    fixes: "Messy first weeks for new hires.",
    how: "A signed offer sets up accounts, a checklist, a welcome note and a 30/60/90-day plan automatically.",
    flow: [
      { role: "Trigger", tools: ["docusign"] },
      { role: "Action", tools: ["n8n"] },
      { role: "Action", tools: ["notion"] },
      { role: "Output", tools: ["slack"] },
    ],
    result: "New hires start with accounts ready, a clear checklist and a plan for their first 90 days.",
  },
];
