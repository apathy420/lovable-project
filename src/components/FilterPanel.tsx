import { SlidersHorizontal } from "lucide-react";

export type SortKey = "newest" | "rating" | "popular";

export interface Filters {
  yearMin: number;
  yearMax: number;
  ratingMin: number;
  sort: SortKey;
}

interface Props {
  filters: Filters;
  setFilters: (f: Filters) => void;
  resultCount: number;
}

const FilterPanel = ({ filters, setFilters, resultCount }: Props) => {
  return (
    <aside className="glass rounded-2xl p-5 md:p-6 space-y-6 lg:sticky lg:top-24">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-widest text-neon-cyan flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4" /> Calibrate
        </h3>
        <span className="text-xs text-muted-foreground">{resultCount} results</span>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Year window</label>
        <div className="flex items-center gap-2">
          <select
            value={filters.yearMin}
            onChange={(e) => setFilters({ ...filters, yearMin: Number(e.target.value) })}
            className="flex-1 bg-input/60 border border-border/60 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-neon-purple"
          >
            {Array.from({ length: 7 }, (_, i) => 2020 + i).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <span className="text-muted-foreground text-xs">→</span>
          <select
            value={filters.yearMax}
            onChange={(e) => setFilters({ ...filters, yearMax: Number(e.target.value) })}
            className="flex-1 bg-input/60 border border-border/60 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-neon-purple"
          >
            {Array.from({ length: 7 }, (_, i) => 2020 + i).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Minimum IMDb</label>
          <span className="font-display text-sm text-neon-cyan">★ {filters.ratingMin.toFixed(1)}</span>
        </div>
        <input
          type="range"
          min={6.5}
          max={9.5}
          step={0.1}
          value={filters.ratingMin}
          onChange={(e) => setFilters({ ...filters, ratingMin: Number(e.target.value) })}
          className="w-full accent-[hsl(var(--neon-purple))]"
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Sort by</label>
        <div className="grid grid-cols-1 gap-2">
          {([["newest","Newest first"],["rating","Highest rated"],["popular","Most popular"]] as [SortKey,string][]).map(([k,label]) => {
            const active = filters.sort === k;
            return (
              <button
                key={k}
                onClick={() => setFilters({ ...filters, sort: k })}
                className={`text-left px-3 py-2 rounded-lg text-sm border transition ${
                  active
                    ? "border-neon-purple text-foreground bg-neon-purple/15"
                    : "border-border/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default FilterPanel;