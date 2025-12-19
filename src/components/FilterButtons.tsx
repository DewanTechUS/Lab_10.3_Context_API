import { useFilter } from "../contexts/FilterContext";
import type { VisibilityFilter } from "../types";

const filters: VisibilityFilter[] = ["all", "active", "completed"];

export function FilterButtons() {
  const { filter, setFilter } = useFilter();

  return (
    <div className="row">
      {filters.map((f) => (
        <button
          key={f}
          className={`btn ${filter === f ? "btnActive" : ""}`}
          onClick={() => setFilter(f)}
        >
          {f}
        </button>
      ))}
    </div>
  );
}
