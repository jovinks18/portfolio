import type { Metadata } from "next";
import BentoShell, { SectionIntro } from "@/components/bento/BentoShell";
import CareerTimeline from "@/components/bento/CareerTimeline";
import LifeUpdates from "@/components/bento/LifeUpdates";
import { experience } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Work | Jovin Sivakumar",
  description: "Roles on a timeline, newest first, plus life updates.",
};

export default function WorkPage() {
  return (
    <BentoShell>
      <SectionIntro
        as="h1"
        kicker="Career"
        title="Work"
        lead="Tea, beer, hiring software, legal AI. Four very different businesses, one habit: find where the work gets stuck, fix it, and make the fix stick."
      />

      <section aria-labelledby="experience-heading" className="mt-12">
        <SectionIntro
          kicker="Experience"
          id="experience-heading"
          title={experience.title}
          lead="Pick a role to see what I owned and what changed."
        />
        <CareerTimeline />
      </section>

      <section aria-labelledby="updates-heading" className="mt-16">
        <SectionIntro
          kicker="Changelog"
          id="updates-heading"
          title="Life updates"
          lead="Release notes for life outside the job description. Newest first."
        />
        <LifeUpdates />
      </section>
    </BentoShell>
  );
}
