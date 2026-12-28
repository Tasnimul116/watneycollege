"use client";

import { ArrowRight, Loader2, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { Fragment, useState, useEffect, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import {
  getProgrammeCategories,
  getProgrammes,
  type ProgrammeSummary,
} from "@/app/courses/data/programmes";
import { coursesHref } from "@/app/courses/courses-href";

const HEADLINE = ["Education", "Empowerment", "Opportunity", "Success"];

export default function Hero() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [resultsOpen, setResultsOpen] = useState(false);

  const [categories, setCategories] = useState<string[]>([]);
  const [courses, setCourses] = useState<ProgrammeSummary[]>([]);
  const [loading, setLoading] = useState(false);

  // Debounce search input to limit API calls
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 400);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  useEffect(() => {
    getProgrammeCategories()
      .then(setCategories)
      .catch((err) => console.error("Failed to load categories", err));
  }, []);

  // Same courses as /courses, narrowed by the search term and category
  useEffect(() => {
    let stale = false;
    setLoading(true);
    getProgrammes({
      search: debouncedSearchTerm,
      category: selectedCategory === "all" ? "" : selectedCategory,
    })
      .then((page) => {
        if (!stale) setCourses(page.items);
      })
      .catch((err) => {
        console.error("Failed to load courses", err);
        if (!stale) setCourses([]);
      })
      .finally(() => {
        if (!stale) setLoading(false);
      });
    return () => {
      stale = true;
    };
  }, [debouncedSearchTerm, selectedCategory]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(
      coursesHref({
        search: searchTerm.trim(),
        category: selectedCategory === "all" ? "" : selectedCategory,
      }),
    );
  };

  return (
    // Fills the screen below the 6rem fixed header, with the photo behind everything
    <section className="relative z-10 flex min-h-[max(34rem,calc(100svh-6rem))] flex-col justify-end bg-watney">
      <Image
        src="/hero-dubai-knowledge-park.jpg"
        alt="Entrance to Dubai Knowledge Park, home of Watney College Dubai"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_60%]"
      />

      {/* Side pattern, over the photo and the navy fade; clipped on its own so the results list can overflow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <div className="absolute left-56 top-0 h-full w-full bg-[url('/pattern/p7.png')] bg-cover bg-center" />
        <div className="absolute right-56 top-0 h-full w-full rotate-180 bg-[url('/pattern/p7.png')] bg-cover bg-center" />
      </div>

      {/* The fade keeps the white text readable on the photo */}
      <div className="relative bg-gradient-to-t from-watney/70 via-watney/65 via-60% to-transparent pt-24">
        <div className="max-w-5xl relative z-20 mx-auto px-4 pb-8 lg:pb-16">
          {/* Two words per line on phones, one line from sm; sized from the container width (cqw) so it always fits */}
          <div className="[container-type:inline-size]">
            <h1 className="grid animate-fade-in-up grid-cols-[auto_auto_1fr] items-center gap-x-3 gap-y-1 whitespace-nowrap text-left text-[6.8cqw] font-bold leading-tight tracking-tight text-white sm:flex sm:justify-between sm:gap-0 sm:text-[3.7cqw] motion-reduce:animate-none">
              {HEADLINE.map((word, index) => (
                <Fragment key={word}>
                  {index > 0 && (
                    <span
                      className={`font-light text-white ${
                        // The divider between the two phone lines
                        index === 2 ? "hidden sm:inline" : ""
                      }`}
                    >
                      {" | "}
                    </span>
                  )}
                  <span>{word}</span>
                </Fragment>
              ))}
            </h1>
          </div>

          <h2 className="mb-4 mt-8 text-center text-2xl font-bold text-white md:text-3xl">
            Explore Our Courses
          </h2>

          <form
            role="search"
            onSubmit={handleSearch}
            className="mx-auto max-w-4xl rounded-lg border border-watney/20 bg-white p-4 shadow-lg"
          >
            <div className="flex flex-col gap-3 md:flex-row">
              <div
                className="relative flex-1"
                onFocus={() => setResultsOpen(true)}
                onBlur={(e) => {
                  // Stay open while focus moves to a result
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setResultsOpen(false);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setResultsOpen(false);
                }}
              >
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-watney"
                />
                <Input
                  aria-label="Course name"
                  type="text"
                  autoComplete="off"
                  placeholder="Course name"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setResultsOpen(true);
                  }}
                  className="h-12 w-full rounded-lg border-watney/40 bg-white pl-12 text-base text-black placeholder:text-black/70 focus-visible:ring-2 focus-visible:ring-watney-blue-primary"
                />

                {/* Opens upwards so it is never below the fold */}
                {resultsOpen && (
                  <div
                    // Keeps focus in the field while the list is pressed or scrolled
                    onMouseDown={(e) => e.preventDefault()}
                    className="absolute bottom-full z-50 mb-2 max-h-72 w-full overflow-auto rounded-lg border border-watney/20 bg-white shadow-xl"
                  >
                    {loading ? (
                      <div className="flex items-center justify-center px-4 py-4 text-sm text-black">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Searching courses...
                      </div>
                    ) : courses.length > 0 ? (
                      courses.map((course) => (
                        <Link
                          href={`/courses/${course.slug}`}
                          key={course.slug}
                          className="flex items-center gap-3 border-b border-watney/10 px-3 py-3 text-left text-black transition-colors last:border-0 hover:bg-watney-blue-light focus-visible:bg-watney-blue-light focus-visible:outline-none"
                        >
                          <Image
                            src={course.image}
                            alt=""
                            width={64}
                            height={48}
                            className="h-12 w-16 shrink-0 rounded object-cover"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-semibold leading-snug">
                              {course.title} ({course.credits} Credits)
                            </span>
                            <span className="mt-0.5 block text-xs">
                              {course.category}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-watney-blue-primary"
                          />
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-sm text-black">
                        No courses found matching your criteria.
                      </div>
                    )}
                  </div>
                )}
              </div>

              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger
                  aria-label="Course category"
                  className="h-12 w-full rounded-lg border-watney/40 bg-white text-base text-black md:w-48"
                >
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
