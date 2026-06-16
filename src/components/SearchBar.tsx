import { useMemo, useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { ContentItem } from "@/data/content";

interface Props {
  items: ContentItem[];
  value: string;
  onChange: (v: string) => void;
  onSelect: (item: ContentItem) => void;
}

const SearchBar = ({ items, value, onChange, onSelect }: Props) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const q = value.trim().toLowerCase();
    if (!q) return [];
    return items
      .filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.subgenres.some((s) => s.toLowerCase().includes(q)),
      )
      .slice(0, 6);
  }, [value, items]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search worlds, timelines, AIs…"
          className="w-full pl-10 pr-4 py-2.5 rounded-full bg-input/60 border border-border/70 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-neon-cyan focus:shadow-[0_0_20px_hsl(var(--neon-cyan)/0.35)] transition"
        />
      </div>
      <AnimatePresence>
        {open && suggestions.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute z-50 mt-2 left-0 right-0 glass rounded-xl overflow-hidden shadow-[var(--shadow-card)]"
          >
            {suggestions.map((s) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(s);
                    setOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 flex items-center justify-between hover:bg-primary/10 transition"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{s.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.type} · {s.year}
                    </p>
                  </div>
                  <span className="text-xs font-display text-neon-cyan">
                    ★ {s.imdbRating.toFixed(1)}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;