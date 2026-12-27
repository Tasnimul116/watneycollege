import Link from "next/link";
import { cn } from "@/lib/utils";

/** First, last, and the pages around the current one; null marks a gap. */
function visiblePages(page: number, totalPages: number): (number | null)[] {
  const pages: (number | null)[] = [];
  for (let n = 1; n <= totalPages; n++) {
    if (n === 1 || n === totalPages || Math.abs(n - page) <= 1) pages.push(n);
    else if (pages[pages.length - 1] !== null) pages.push(null);
  }
  return pages;
}

const item =
  "inline-flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-semibold";
const link = `${item} border border-watney/30 text-black transition-colors hover:border-watney hover:bg-watney-blue-light`;

export default function CoursePagination({
  page,
  totalPages,
  hrefFor,
}: {
  page: number;
  totalPages: number;
  hrefFor: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Course pages"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className={link}>
          Previous
        </Link>
      )}
      {visiblePages(page, totalPages).map((n, index) =>
        n === null ? (
          <span key={`gap-${index}`} aria-hidden="true" className="text-black">
            …
          </span>
        ) : n === page ? (
          <span
            key={n}
            aria-current="page"
            className={cn(item, "bg-watney text-white")}
          >
            {n}
          </span>
        ) : (
          <Link key={n} href={hrefFor(n)} aria-label={`Page ${n}`} className={link}>
            {n}
          </Link>
        )
      )}
      {page < totalPages && (
        <Link href={hrefFor(page + 1)} className={link}>
          Next
        </Link>
      )}
    </nav>
  );
}
