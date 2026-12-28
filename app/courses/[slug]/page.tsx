import UnderDevelopment from "@/components/under-development";
import { getProgrammeBySlug } from "../data/programmes";
import ProgrammeHero from "./components/programme-hero";
import SectionNav, { type SectionLink } from "./components/section-nav";
import {
  AdmissionSection,
  AssessmentSection,
  EligibilitySection,
  ModulesSection,
  OutcomesSection,
  OverviewSection,
  QueriesSection,
} from "./components/programme-sections";

const sections: SectionLink[] = [
  { id: "overview", label: "Overview" },
  { id: "curriculum", label: "Programme Modules" },
  { id: "outcomes", label: "Learning Outcomes" },
  { id: "eligibility", label: "Eligibility Criteria" },
  { id: "admission", label: "Admission Process" },
  // { id: "assessment", label: "Assessment & Grading" },
];

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);

  // Courses that are not published here yet keep the notice they had before.
  if (!programme) return <UnderDevelopment title="Courses" />;

  return (
    <main>
      <ProgrammeHero programme={programme} />
      <SectionNav sections={sections} />
      <OverviewSection overview={programme.overview} />
      <ModulesSection modules={programme.modules} credits={programme.credits} />
      <OutcomesSection learningOutcomes={programme.learningOutcomes} />
      <EligibilitySection
        eligibility={programme.eligibility}
        image={programme.image}
      />
      <AdmissionSection admission={programme.admission} />
      {/* <AssessmentSection assessment={programme.assessment} /> */}
      {/* <QueriesSection title={programme.title} /> */}
    </main>
  );
}
