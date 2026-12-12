import {
  siAirtable,
  siClaude,
  siGmail,
  siHubspot,
  siLinear,
  siN8n,
  siNotion,
  siZapier,
  type SimpleIcon,
} from "simple-icons";
import type { ToolId } from "@/data/workflows";

/**
 * Tool logos, drawn on a white chip so brand colours stay true in both themes.
 * - `icon`: from Simple Icons (simple-icons on npm), in the brand's own colour.
 * - `file`: official artwork in /public/logos for tools Simple Icons doesn't
 *   carry. Sources: OpenAI openai.com/brand (logo kit), Slack slack.com/media-kit,
 *   Clay clay.com/press (logo kit), Docusign docusign.com (symbol from the
 *   official logo SVG), LinkedIn brand.linkedin.com/downloads (In logo kit),
 *   Granola granola.ai (official app icon; its press kit is a Google Drive folder).
 * A tool with neither renders as a labelled placeholder.
 */
type ToolEntry = { name: string; icon: SimpleIcon | null; file?: string };

export const TOOLS: Record<ToolId, ToolEntry> = {
  granola: { name: "Granola", icon: null, file: "/logos/granola.png" },
  openai: { name: "OpenAI", icon: null, file: "/logos/openai.svg" },
  claude: { name: "Claude", icon: siClaude },
  gmail: { name: "Gmail", icon: siGmail },
  slack: { name: "Slack", icon: null, file: "/logos/slack.svg" },
  notion: { name: "Notion", icon: siNotion },
  airtable: { name: "Airtable", icon: siAirtable },
  hubspot: { name: "HubSpot", icon: siHubspot },
  clay: { name: "Clay", icon: null, file: "/logos/clay.png" },
  linear: { name: "Linear", icon: siLinear },
  n8n: { name: "n8n", icon: siN8n },
  zapier: { name: "Zapier", icon: siZapier },
  docusign: { name: "Docusign", icon: null, file: "/logos/docusign.svg" },
  linkedin: { name: "LinkedIn", icon: null, file: "/logos/linkedin.png" },
};

export default function ToolLogo({ tool }: { tool: ToolId }) {
  const { name, icon, file } = TOOLS[tool];
  if (file) {
    return (
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-black/5 bg-white shadow-sm">
        {/* eslint-disable-next-line @next/next/no-img-element -- tiny static logo */}
        <img src={file} alt={`${name} logo`} width={20} height={20} className="h-5 w-5 object-contain" />
      </span>
    );
  }
  if (!icon) {
    return (
      <span
        role="img"
        aria-label={`${name} logo (placeholder)`}
        title={`${name}: logo needed`}
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-dashed border-bn-faint text-center text-[8px] font-medium uppercase leading-tight tracking-wide text-bn-muted"
      >
        Logo
        <br />
        needed
      </span>
    );
  }
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-black/5 bg-white shadow-sm">
      <svg role="img" aria-label={`${name} logo`} viewBox="0 0 24 24" width={20} height={20}>
        <path d={icon.path} fill={`#${icon.hex}`} />
      </svg>
    </span>
  );
}
