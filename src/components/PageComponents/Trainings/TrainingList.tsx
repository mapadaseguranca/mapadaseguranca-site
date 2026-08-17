"use client";

import { useEffect, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTrainingFilters } from "@/hooks/TrainingFiltersContext";
import { TrainingCard } from "@/components/PageComponents/TrainingCard";
import { PaginationMenu } from "./PaginationMenu";
import { NRCard35 } from "../NRCard-35";

const ITEMS_PER_PAGE = 12;

export const TrainingList = () => {
  const { filtered } = useTrainingFilters();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const pageParam = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const currentPage = Number.isNaN(pageParam) || pageParam < 1 ? 1 : pageParam;
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginated = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filtered, safePage]);

  useEffect(() => {
    if (safePage === currentPage) return;

    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(safePage));

    const nextUrl = params.toString() ? `${pathname}?${params.toString()}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [currentPage, pathname, router, safePage, searchParams]);

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <NRCard35/>
        {paginated.map((t) => (
          <TrainingCard key={t.slug} training={t} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            Nenhum treinamento encontrado com esses filtros.
          </div>
        )}
      </div>
      {totalPages > 1 && <PaginationMenu currentPage={safePage} totalPages={totalPages} />}
    </div>
  );
};

export default TrainingList;
