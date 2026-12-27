import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Programme } from "../../data/programmes";
import EnquiryForm from "./enquiry-form";
import ProgrammeIcon from "./programme-icon";
import Reveal from "./reveal";

/** `scroll-mt` clears the fixed site header and the sticky section nav. */
const section = "scroll-mt-[164px] py-12 lg:py-16";
const tinted = "bg-watney-blue-light/50";
const heading = "text-2xl font-bold tracking-tight text-watney lg:text-3xl";
const body = "text-base leading-relaxed text-black lg:text-lg";
const panel = "rounded-lg border border-watney/20 bg-white";
const split = "grid gap-6 lg:grid-cols-2 lg:gap-16";

export function OverviewSection({ overview }: Pick<Programme, "overview">) {
  return (
    <section id="overview" className={`${section} bg-white`}>
      <Reveal className="container">
        <h2 className={heading}>Programme Overview</h2>
        <div className={`mt-5 space-y-4 ${body}`}>
          {overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export function ModulesSection({
  modules,
  credits,
}: Pick<Programme, "modules" | "credits">) {
  return (
    <section id="curriculum" className={`${section} ${tinted}`}>
      <Reveal className="container grid gap-8 lg:grid-cols-3 lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-48">
            <h2 className={heading}>Programme Modules</h2>
            <p className={`mt-4 ${body}`}>
              {modules.length} {modules.length === 1 ? "module" : "modules"},{" "}
              {credits} UK credits in total
            </p>
          </div>
        </div>
        <Accordion
          type="single"
          collapsible
          defaultValue={modules[0]?.title}
          className="border-t-2 border-watney lg:col-span-2"
        >
          {modules.map((module) => (
            <AccordionItem
              key={module.title}
              value={module.title}
              className="border-watney/25"
            >
              <AccordionTrigger className="py-5 text-lg font-semibold leading-snug text-black hover:text-watney-blue-primary hover:no-underline data-[state=open]:text-watney-blue-primary lg:py-6 lg:text-xl lg:leading-snug [&>svg]:text-watney-blue-primary">
                {module.title}
              </AccordionTrigger>
              <AccordionContent className="max-w-[62ch] pb-7 pr-9 text-base leading-relaxed text-black lg:text-lg lg:leading-relaxed">
                {module.description}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}

export function OutcomesSection({
  learningOutcomes,
}: Pick<Programme, "learningOutcomes">) {
  return (
    <section id="outcomes" className={`${section} bg-white`}>
      <Reveal className="container">
        <h2 className={heading}>Learning Outcomes</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {learningOutcomes.map((outcome) => (
            <li
              key={outcome.title}
              className={`flex items-center gap-4 p-5 ${panel}`}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-watney-blue-light">
                <ProgrammeIcon
                  name={outcome.icon}
                  className="h-6 w-6 text-watney-blue-primary"
                />
              </span>
              <h3 className="text-base font-semibold leading-snug text-black lg:text-lg">
                {outcome.title}
              </h3>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function EligibilitySection({
  eligibility,
  image,
}: Pick<Programme, "eligibility" | "image">) {
  return (
    <section
      id="eligibility"
      className={`${section} relative overflow-hidden bg-watney text-white`}
    >
      <Image src={image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-watney/90" />
      <Reveal className="container relative">
        <h2 className="text-2xl font-bold tracking-tight lg:text-3xl">
          Eligibility Criteria
        </h2>
        <ul className="mt-5 list-disc space-y-2.5 pl-5 text-base leading-relaxed lg:text-lg">
          {eligibility.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function AdmissionSection({ admission }: Pick<Programme, "admission">) {
  return (
    <section id="admission" className={`${section} bg-white`}>
      <Reveal className="container">
        <div className={split}>
          <h2 className={heading}>Admissions Process</h2>
          <p className={body}>{admission.intro}</p>
        </div>
        <ol className="mt-12 flex flex-col lg:mt-16 lg:flex-row">
          {admission.steps.map((step, index) => (
            <li
              key={step}
              className="group relative flex flex-1 gap-5 pb-8 last:pb-0 lg:flex-col lg:gap-8 lg:pb-0 lg:pr-6"
            >
              {/* The line on to the next step: down, or across from lg. */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[21px] top-11 w-0.5 bg-watney-blue-accent group-last:hidden lg:bottom-auto lg:left-11 lg:right-0 lg:top-[21px] lg:h-0.5 lg:w-auto"
              />
              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-watney text-lg font-medium text-white"
              >
                {index + 1}
              </span>
              <p className="pt-2 text-lg font-medium leading-snug text-black lg:max-w-[14ch] lg:pt-0 lg:text-xl lg:leading-snug">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

/** Lightest to darkest, so the highest grade is always the navy one. */
const gradeColours = [
  "bg-watney-blue-accent text-black",
  "bg-watney-blue-primary text-white",
  "bg-watney text-white",
];

export function AssessmentSection({ assessment }: Pick<Programme, "assessment">) {
  const { pattern, grading } = assessment;
  return (
    <section
      id="assessment"
      className={`${section} ${tinted}`}
    >
      <Reveal className="container">
        <div className={split}>
          <h2 className={heading}>Assessment &amp; Grading</h2>
          <p className={body}>{assessment.intro}</p>
        </div>

        <div className={`mt-12 lg:mt-16 ${split}`}>
          <div className="flex flex-col">
            <h3 className="text-xl font-medium text-watney lg:text-2xl">
              Assessment Pattern
            </h3>
            <ul className="mt-6 flex flex-1 flex-col border-t border-watney/25">
              {pattern.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-1 items-center gap-5 border-b border-watney/25 py-5 text-lg font-medium text-black lg:text-xl"
                >
                  <ProgrammeIcon
                    name={item.icon}
                    className="h-7 w-7 shrink-0 text-watney-blue-primary"
                  />
                  {item.title}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-medium text-watney lg:text-2xl">
              Grading Pattern
            </h3>
            {/* Each grade stands a step higher than the one before it. */}
            <ol className="mt-6 flex h-64 items-end gap-3 sm:gap-4 lg:h-72">
              {grading.map((grade, index) => {
                const fromTop = grading.length - 1 - index;
                return (
                  <li
                    key={grade}
                    style={{ height: `${((index + 1.4) / (grading.length + 0.4)) * 100}%` }}
                    className={`flex min-w-0 flex-1 items-start rounded-lg p-3 text-base font-medium sm:p-5 sm:text-xl ${
                      gradeColours[Math.max(0, gradeColours.length - 1 - fromTop)]
                    }`}
                  >
                    {grade}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function QueriesSection({ title }: Pick<Programme, "title">) {
  return (
    <section className="bg-white py-12 lg:py-16">
      <Reveal className="container grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-watney lg:text-4xl">
            Still have queries?
            <br />
            Let&apos;s connect
          </h2>
          <p className={`mt-4 max-w-md ${body}`}>
            If anything about this programme is unclear, send us a message and
            our team will help.
          </p>
        </div>
        <EnquiryForm programmeTitle={title} />
      </Reveal>
    </section>
  );
}
