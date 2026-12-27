import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProgrammeSummary } from "../data/programmes";

export default function CourseCard({ course }: { course: ProgrammeSummary }) {
  return (
    <li className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-watney/30 bg-white transition-shadow duration-300 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course.image}
          alt={course.imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h2 className="text-xl font-semibold leading-snug tracking-tight text-black transition-colors group-hover:text-watney">
          {course.title} ({course.credits} Credits)
        </h2>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-black">
          {course.summary}
        </p>
        <p className="mb-4 mt-6 flex flex-1 items-end text-sm text-black">
          <span className="inline-flex items-center">
            <Tag aria-hidden="true" className="mr-1.5 h-4 w-4" />
            {course.category}
          </span>
        </p>
        {/* The link's ::after covers the card, so a click anywhere opens it. */}
        <Button asChild className="h-10 w-full">
          <Link
            href={`/courses/${course.slug}`}
            aria-label={`Learn more about ${course.title}`}
            className="after:absolute after:inset-0"
          >
            Learn More
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </li>
  );
}
