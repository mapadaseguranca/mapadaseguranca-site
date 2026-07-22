"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { TRAININGS, type Category } from "@/data/nrs";

type TrainingFiltersContextValue = {
  query: string;
  setQuery: (q: string) => void;
  cats: Category[];
  setCats: (c: Category[]) => void;
  mods: string[];
  setMods: (m: string[]) => void;
  toggle: <T extends string>(list: T[], v: T, set: (v: T[]) => void) => void;
  filtered: typeof TRAININGS;
};

const TrainingFiltersContext = createContext<TrainingFiltersContextValue | undefined>(undefined);

export const TrainingFiltersProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQueryState] = useState(searchParams.get("query") ?? "");
  const [cats, setCats] = useState<Category[]>([]);
  const [mods, setMods] = useState<string[]>([]);

  const setQuery = (value: string) => {
    setQueryState(value);

    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("query", value);
    } else {
      params.delete("query");
    }

    const nextSearch = params.toString();
    const nextUrl = nextSearch ? `${pathname}?${nextSearch}` : pathname;
    router.replace(nextUrl, { scroll: false });
  };

  useEffect(() => {
    const paramValue = searchParams.get("query") ?? "";
    setQueryState((currentValue) => (currentValue === paramValue ? currentValue : paramValue));
  }, [searchParams]);

  const toggle = <T extends string>(list: T[], v: T, set: (v: T[]) => void) => {
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  };

  const filtered = useMemo(() => {
    return TRAININGS.filter((t) => {
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.nr.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q);
      const matchC = cats.length === 0 || cats.includes(t.category);
      const matchM = mods.length === 0 || mods.includes(t.modality);
      return matchQ && matchC && matchM;
    });
  }, [query, cats, mods]);

  return (
    <TrainingFiltersContext.Provider
      value={{ query, setQuery, cats, setCats, mods, setMods, toggle, filtered }}
    >
      {children}
    </TrainingFiltersContext.Provider>
  );
};

export const useTrainingFilters = () => {
  const ctx = useContext(TrainingFiltersContext);
  if (!ctx) throw new Error("useTrainingFilters must be used within TrainingFiltersProvider");
  return ctx;
};
