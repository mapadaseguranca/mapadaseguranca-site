"use client"

import { CATEGORIES } from "@/data/nrs";
import { Filter } from "lucide-react";
import { useTrainingFilters } from "@/context/TrainingFiltersContext";

export const Filters = () => {
  const { cats, setCats, setMods, toggle, setQuery } = useTrainingFilters();

  return (
    <aside className="rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-24 lg:self-start">
      <div className="flex items-center gap-2 border-b border-border pb-3 text-sm font-semibold text-foreground">
        <Filter className="h-4 w-4 text-primary" /> Filtros
      </div>

      <div className="mt-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Categoria
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => {
            const active = cats.includes(c);
            return (
              <button
                key={c}
                type="button"
                onClick={() => toggle(cats, c, setCats)}
                className={
                  "rounded-full border px-2.5 py-1 text-xs transition-colors " +
                  (active
                    ? "border-primary bg-primary-soft text-primary-foreground"
                    : "border-border bg-white text-muted-foreground hover:border-primary/40")
                }
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          setCats([]);
          setMods([]);
          setQuery("");
        }}
        className="mt-6 w-full rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        Limpar filtros
      </button>
    </aside>
  );
};
