"use client"

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CATEGORIES, TRAININGS, type Category } from "@/data/nrs";

type TrainingFiltersContextValue = {
  query: string;
  setQuery: (q: string) => void;
  cats: Category[];
  setCats: (c: Category[]) => void;
  mods: string[];
  setMods: (m: string[]) => void;
  clearFilters: () => void;
  toggle: <T extends string>(list: T[], v: T, set: (v: T[]) => void) => void;
  filtered: typeof TRAININGS;
};

const TrainingFiltersContext = createContext<TrainingFiltersContextValue | undefined>(undefined);

const buildUrl = (pathname: string, params: URLSearchParams) => {
  const nextSearch = params.toString();
  return nextSearch ? `${pathname}?${nextSearch}` : pathname;
};

const slugifyCategory = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const getCategoryFromSlug = (value: string): Category | undefined => {
  const normalizedValue = slugifyCategory(value);

  if (!normalizedValue) {
    return undefined;
  }

  return (
    CATEGORIES.find((category) => slugifyCategory(category) === normalizedValue) ??
    (CATEGORIES.find((category) => category === (value as Category)) as Category | undefined)
  );
};

export const TrainingFiltersProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [query, setQueryState] = useState(searchParams.get("query") ?? "");
  const [cats, setCatsState] = useState<Category[]>(() => {
    const catsParam = searchParams.get("categories");
    if (!catsParam) return [];

    return catsParam
      .split(",")
      .map((value) => value.trim())
      .map((value) => getCategoryFromSlug(value))
      .filter((value): value is Category => Boolean(value));
  });
  const [mods, setMods] = useState<string[]>([]);

  const updateSearchParams = (updater: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(window.location.search);
    updater(params);
    router.replace(buildUrl(pathname, params), { scroll: false });
  };

  const setQuery = (value: string) => {
    setQueryState(value);

    updateSearchParams((params) => {
      if (value) {
        params.set("query", value);
      } else {
        params.delete("query");
      }
    });
  };

  const setCats = (value: Category[]) => {
    setCatsState(value);

    updateSearchParams((params) => {
      if (value.length > 0) {
        params.set("categories", value.map((category) => slugifyCategory(category)).join(","));
      } else {
        params.delete("categories");
      }
    });
  };

  const clearFilters = () => {
    setQueryState("");
    setCatsState([]);
    setMods([]);

    updateSearchParams((params) => {
      params.delete("query");
      params.delete("categories");
    });
  };

  useEffect(() => {
    const paramValue = searchParams.get("query") ?? "";
    setQueryState((currentValue) => (currentValue === paramValue ? currentValue : paramValue));

    const catsParam = searchParams.get("categories");
    const nextCats = catsParam
      ? catsParam
          .split(",")
          .map((value) => value.trim())
          .map((value) => getCategoryFromSlug(value))
          .filter((value): value is Category => Boolean(value))
      : [];

    setCatsState((currentValue) => {
      const same =
        currentValue.length === nextCats.length &&
        currentValue.every((value, index) => value === nextCats[index]);

      return same ? currentValue : nextCats;
    });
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
      value={{ query, setQuery, cats, setCats, mods, setMods, clearFilters, toggle, filtered }}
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
