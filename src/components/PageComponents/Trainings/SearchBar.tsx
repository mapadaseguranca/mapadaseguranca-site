"use client"

import { Search } from "lucide-react";
import { useTrainingFilters } from "@/context/TrainingFiltersContext";

export const SearchBar = () => {
  const { query, setQuery } = useTrainingFilters();
  return (
    <div className="mt-12 max-h-16">
      <label className="flex w-full max-w-full md:max-w-sm items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 focus-within:border-primary/50 mb-10">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por NR, tema…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </label>
    </div>
  );
};
