import React, { createContext, useContext, useState } from "react";
import type { VisibilityFilter } from "../types";

type FilterContextValue = {
  filter: VisibilityFilter;
  setFilter: (filter: VisibilityFilter) => void;
};

const FilterContext = createContext<FilterContextValue | undefined>(undefined);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState<VisibilityFilter>("all");

  return (
    <FilterContext.Provider value={{ filter, setFilter }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  const filtercontext = useContext(FilterContext);
  if (!filtercontext) throw new Error("useFilter use it inside FilterProvider");
  return filtercontext;
}
