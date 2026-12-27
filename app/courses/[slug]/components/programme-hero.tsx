import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, GraduationCap } from "lucide-react";
import type { Programme } from "../../data/programmes";

const label =
  "inline-flex items-center rounded-md border border-white/40 px-3 py-1.5 text-sm font-semibold leading-none text-white";

export default function ProgrammeHero({ programme }: { programme: Programme }) {
  const { awardingBody } = programme;
  const facts = [
    { name: "Duration", value: programme.duration, Icon: Clock },
    {
      name: "Credits",
      value: `${programme.credits} UK credits`,
      Icon: GraduationCap,
    },
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={programme.image}
          alt={programme.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-watney/85 via-watney/65 to-watney/50 lg:via-watney/60 lg:to-watney/45" />
      </div>

      <div className="container pt-6 lg:pt-8">
        <Link
          href="/courses"
          className="group inline-flex h-11 items-center gap-2.5 rounded-full border border-white/30 bg-white/15 pl-4 pr-5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:border-white hover:bg-white hover:text-watney focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-watney"
        >
          <ArrowLeft
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
          />
          Back to Courses
        </Link>
      </div>

      <div className="container flex flex-col gap-10 pb-12 pt-10 lg:flex-row lg:items-end lg:gap-0 lg:pb-14 lg:pt-20">
        <div className="flex-1 lg:pr-12">
          <span className={label}>{programme.level}</span>
          <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white lg:text-5xl">
            {programme.title}
          </h1>
          <dl className="mt-8 flex flex-col gap-5 sm:flex-row sm:gap-10">
            {facts.map(({ name, value, Icon }) => (
              <div key={name} className="flex items-center gap-3 text-white">
                <Icon
                  className="h-7 w-7 shrink-0 text-watney-blue-accent"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-sm leading-none">{name}</dt>
                  <dd className="mt-2 text-base font-semibold leading-none">
                    {value}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col items-start border-white/40 lg:w-[400px] lg:self-stretch lg:border-l lg:pl-12">
          <span className={label}>Awarded by</span>
          {awardingBody.logo ? (
            <Image
              src={awardingBody.logo}
              alt={awardingBody.name}
              width={288}
              height={60}
              className="mt-6 h-14 w-auto max-w-full object-contain object-left"
            />
          ) : (
            <p className="mt-6 text-3xl font-bold text-white">
              {awardingBody.name}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
