import Link from "next/link";
import { BookOpen, GraduationCap } from "lucide-react";
import CourseCard from "./components/course-card";
import CourseFilters from "./components/course-filters";
import CoursePagination from "./components/course-pagination";
import { coursesHref } from "./courses-href";
import { getProgrammeCategories, getProgrammes } from "./data/programmes";

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

const pattern =
  "pointer-events-none absolute top-0 h-full w-full bg-[url('/pattern/p7.png')] bg-cover bg-center";

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const search = first(params.search);
  const category = first(params.category);
  const [courses, categories] = await Promise.all([
    getProgrammes({
      search,
      category,
      page: Number.parseInt(first(params.page), 10) || 1,
    }),
    getProgrammeCategories(),
  ]);

  return (
    <main className="bg-white">
      <section className="relative overflow-hidden bg-ocean-breeze py-20">
        <div aria-hidden="true" className={`${pattern} right-[308px] rotate-180`} />
        <div aria-hidden="true" className={`${pattern} left-[308px]`} />
        <div className="container relative z-10 text-center">
          <GraduationCap
            aria-hidden="true"
            className="mx-auto mb-6 h-16 w-16 text-watney-blue-primary"
          />
          <h1 className="mb-6 text-4xl font-black text-black sm:text-5xl md:text-6xl">
            Explore Our <span className="text-watney-blue-primary">Courses</span>
          </h1>
          <p className="mb-12 text-lg leading-relaxed text-black">
            Discover world-class programs designed to advance your career and
            unlock new opportunities.
          </p>
          <CourseFilters
            search={search}
            category={category}
            categories={categories}
          />
        </div>
      </section>

      <section className="container py-20">
        <p role="status" className="sr-only">
          {courses.total} {courses.total === 1 ? "course" : "courses"} found
        </p>
        {courses.items.length > 0 ? (
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.items.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </ul>
        ) : (
          <div className="py-12 text-center">
            <BookOpen
              aria-hidden="true"
              className="mx-auto mb-4 h-16 w-16 text-watney-blue-primary"
            />
            <h2 className="mb-2 text-xl font-semibold text-black">
              No courses found
            </h2>
            <Link
              href="/courses"
              className="font-semibold text-watney-blue-primary underline"
            >
              Show all courses
            </Link>
          </div>
        )}
        <CoursePagination
          page={courses.page}
          totalPages={courses.totalPages}
          hrefFor={(page) => coursesHref({ search, category, page })}
        />
      </section>
    </main>
  );
}
