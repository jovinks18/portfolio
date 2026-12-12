import type { Metadata } from "next";
import BentoShell, { SectionIntro } from "@/components/bento/BentoShell";
import WorkflowCard from "@/components/bento/WorkflowCard";
import { workflows } from "@/data/workflows";

export const metadata: Metadata = {
  title: "Workflows | Jovin Sivakumar",
  description: "Ten ops workflows: the problem each one fixes, how it works, and the tools it runs on.",
};

export default function WorkflowsPage() {
  return (
    <BentoShell>
      <SectionIntro
        as="h1"
        kicker="Ops playbook"
        title="Workflows"
        lead="Ten workflows I'd set up on any team: the problem each one fixes, how it works, and the tools it runs on. Steal any of them."
      />
      <div className="grid gap-3 lg:grid-cols-2">
        {workflows.map((w, i) => (
          <WorkflowCard key={w.title} workflow={w} index={i} />
        ))}
      </div>
    </BentoShell>
  );
}
