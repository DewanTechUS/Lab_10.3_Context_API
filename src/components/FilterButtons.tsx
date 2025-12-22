import { useFilter } from "../contexts/FilterContext";
import type { VisibilityFilter } from "../types";

const filters: VisibilityFilter[] = ["all", "active", "completed"];

export function FilterButtons() {
  const { filter, setFilter } = useFilter();

  return (
    <div className="centerButtons">
      {filters.map((filterOption) => (
        <button
          key={filterOption}
          className={`btn ${filter === filterOption ? "btnActive" : ""}`}
          onClick={() => setFilter(filterOption)}
        >
          {filterOption}
        </button>
      ))}
    </div>
  );
}
