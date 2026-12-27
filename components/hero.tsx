"use client";

import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  BookOpen,
  ArrowRight,
  Search,
  Filter,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import {
  getProgrammeCategories,
  getProgrammes,
  type ProgrammeSummary,
} from "@/app/courses/data/programmes";

export default function Hero() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchFocused, setSearchFocused] = useState(false);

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

  return (
    <section className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden py-20 md:py-0">
      <div className="absolute left-80 top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none z-0"></div>
      <div className="absolute right-80 top-0 w-full h-full bg-[url('/pattern/p7.png')] bg-cover bg-center pointer-events-none rotate-180 z-0"></div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-watney-blue-secondary rounded-full blur-3xl opacity-80 animate-pulse-light"></div>
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-watney-blue-primary/10 rounded-full blur-3xl animate-float-light delay-500"></div>
        <div className="absolute bottom-10 left-1/3 w-24 h-24 bg-watney-blue-accent/10 rounded-full blur-3xl animate-float-light delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 md:mt-10">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Right Content */}
          <div className="order-1 lg:order-2 flex justify-center items-center animate-fade-in delay-500">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg">
              <img
                src="./hero.png"
                alt="Happy College Student"
                className="w-full h-auto object-contain rounded-full shadow-2xl"
              />
              <div className="absolute top-[20%] left-0 transform -translate-x-1/2 bg-white rounded-full p-2 sm:p-3 shadow-lg animate-float-light">
                <GraduationCap className="w-8 h-8 sm:w-10 sm:h-10 text-watney-blue-primary" />
              </div>
              <div className="absolute top-[40%] right-0 transform translate-x-1/2 bg-white rounded-full p-2 sm:p-3 shadow-lg animate-float-light delay-300">
                <BookOpen className="w-8 h-8 sm:w-10 sm:h-10 text-watney-blue-secondary" />
              </div>
            </div>
          </div>

          {/* Left Content */}
          <div className="order-2 lg:order-1 space-y-8 text-center lg:text-left animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight text-gray-900">
                <span className="block">Education. Empowerment.</span>
                <span className="block text-watney-blue-primary">
                  Opportunity. Success.
                </span>
              </h1>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start animate-fade-in delay-400">
              <Link href="/courses">
                <Button className="btn-watney-primary flex items-center justify-center w-full sm:w-auto">
                  Apply Now <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Dynamic Course Search Section */}
        <div className="container mx-auto relative pb-24 sm:pb-32">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-4 mt-10 text-gray-800">
            Explore Our <span className="text-gradient-watney">Courses</span>
          </h2>

          <div className="max-w-4xl mx-auto bg-white rounded-lg p-4 sm:p-6 shadow-lg mb-8 relative">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Dynamic Search Input */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                  className="w-full pl-10 h-12 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Live Search Results Dropdown */}
                {(searchTerm !== "" || searchFocused) && (
                  <div className="absolute z-[1000] w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-64 overflow-auto">
                    {loading ? (
                      <div className="flex items-center justify-center px-4 py-3 text-black text-sm">
                        <Loader2 className="w-4 h-4 animate-spin mr-2" />
                        Searching courses...
                      </div>
                    ) : courses.length > 0 ? (
                      courses.map((course) => (
                        <Link
                          href={`/courses/${course.slug}`}
                          key={course.slug}
                          className="flex items-center gap-3 border-b border-watney/10 px-3 py-3 text-left text-black transition-colors last:border-0 hover:bg-watney-blue-light"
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
                      <div className="px-4 py-3 text-black text-sm text-center">
                        No courses found matching your criteria.
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Dynamic Category Filter */}
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-full md:w-48 h-12 text-gray-700">
                  <Filter className="w-4 h-4 mr-2" />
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
          </div>
        </div>
      </div>
    </section>
  );
}