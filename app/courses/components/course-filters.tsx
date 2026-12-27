"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { coursesHref } from "../courses-href";

/** Radix Select does not allow an empty value. */
const ALL = "all";

export default function CourseFilters({
  search,
  category,
  categories,
}: {
  search: string;
  category: string;
  categories: string[];
}) {
  const router = useRouter();
  const [text, setText] = useState(search);
  const applied = useRef(search);

  // The URL changed from outside this field (back button, "show all").
  useEffect(() => {
    if (search === applied.current) return;
    applied.current = search;
    setText(search);
  }, [search]);

  const apply = (nextSearch: string, nextCategory: string) => {
    applied.current = nextSearch;
    router.replace(coursesHref({ search: nextSearch, category: nextCategory }), {
      scroll: false,
    });
  };

  useEffect(() => {
    const next = text.trim();
    if (next === applied.current) return;
    const timer = setTimeout(() => apply(next, category), 400);
    return () => clearTimeout(timer);
  });

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        apply(text.trim(), category);
      }}
      className="mx-auto flex max-w-4xl flex-col gap-4 rounded-lg bg-white p-6 shadow-lg md:flex-row"
    >
      <div className="relative flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-black"
        />
        <Input
          type="search"
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-label="Search courses"
          placeholder="Search courses..."
          className="h-12 pl-10 text-black placeholder:text-black"
        />
      </div>
      <Select
        value={category || ALL}
        onValueChange={(value) => apply(text.trim(), value === ALL ? "" : value)}
      >
        <SelectTrigger
          aria-label="Category"
          className="h-12 w-full text-black md:w-48"
        >
          <Filter aria-hidden="true" className="mr-2 h-4 w-4" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>All Categories</SelectItem>
          {categories.map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </form>
  );
}
