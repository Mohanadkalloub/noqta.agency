"use client";

import { useState, type ReactNode } from "react";

type Props = {
  allLabel: string;
  categories: string[];
  items: { category: string; node: ReactNode }[];
};

export function WorkFilter({ allLabel, categories, items }: Props) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? items.filter((item) => item.category === active) : items;

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group">
        {[null, ...categories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              active === category
                ? "border-accent bg-accent text-night"
                : "border-line text-muted hover:border-paper hover:text-paper"
            }`}
          >
            {category ?? allLabel}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{visible.map((item) => item.node)}</div>
    </>
  );
}
