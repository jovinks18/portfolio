import type { Metadata } from "next";
import BentoShell, { SectionIntro } from "@/components/bento/BentoShell";
import StudyJourney from "@/components/bento/StudyJourney";
import { educationTimeline } from "@/data/portfolioData";
import { buildStudyMap } from "@/lib/studyMap";

export const metadata: Metadata = {
  title: "Education | Jovin Sivakumar",
  description: "From Computer Science in Punjab to a Master in Management across Paris, Seoul and Berkeley.",
};

export default function EducationPage() {
  const map = buildStudyMap(educationTimeline);
  return (
    <BentoShell background="none">
      <div className="relative z-10">
        <SectionIntro
          as="h1"
          kicker="Study map"
          title="Education"
          lead="Four schools in four countries. Scroll to follow the route."
        />
      </div>
      <StudyJourney stops={educationTimeline} map={map} />
    </BentoShell>
  );
}
