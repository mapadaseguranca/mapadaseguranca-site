"use client"

import { TrainingFiltersProvider } from "@/context/TrainingFiltersContext";
import { SearchBar } from "./SearchBar";
import { Filters } from "./Filters";
import { TrainingList } from "./TrainingList";

export const TrainingsClient = () => {
  return (
    <TrainingFiltersProvider>
      <div className="flex flex-col gap-6 md:justify-between">
        <SearchBar />
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <Filters />
        <TrainingList />
      </div>
    </TrainingFiltersProvider>
  );
};

export default TrainingsClient;
