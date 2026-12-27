"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface SectionLink {
  id: string;
  label: string;
}

/** Site header (96px) + this bar, plus a little slack. */
const ACTIVE_OFFSET = 190;

export default function SectionNav({ sections }: { sections: SectionLink[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const update = () => {
      let current = sections[0]?.id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  // On small screens the bar scrolls sideways; keep the active link visible.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !item) return;
    list.scrollTo({
      left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label="Programme sections"
      className="sticky top-24 z-30 border-b border-watney/10 bg-white/95 backdrop-blur"
    >
      <ul
        ref={listRef}
        className="container relative flex gap-1 overflow-x-auto py-2 scrollbar-hide"
      >
        {sections.map(({ id, label }) => (
          <li key={id} data-id={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "relative block whitespace-nowrap px-4 py-3.5 text-base font-semibold transition-colors hover:text-watney",
                active === id ? "text-watney" : "text-black"
              )}
            >
              {label}
              <span
                className={cn(
                  "absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-watney transition-transform duration-300",
                  active === id ? "scale-x-100" : "scale-x-0"
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
