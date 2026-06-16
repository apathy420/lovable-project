import { motion } from "framer-motion";

export type Category = "All" | "TV Series" | "Documentary";
export const SUBGENRE_TABS = [
  "All",
  "Time Travel",
  "Parallel Universes",
  "AI & Robotics",
  "Space Exploration",
  "Psychological Thriller",
  "Dystopian",
] as const;
export type SubgenreTab = (typeof SUBGENRE_TABS)[number];

interface Props {
  category: Category;
  setCategory: (c: Category) => void;
  subgenre: SubgenreTab;
  setSubgenre: (s: SubgenreTab) => void;
}

const TAB_LABEL: Record<Category, string> = {
  All: "All",
  "TV Series": "TV Series",
  Documentary: "Documentaries",
};

const CategoryTabs = ({ category, setCategory, subgenre, setSubgenre }: Props) => {
  const categories: Category[] = ["All", "TV Series", "Documentary"];
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`relative px-5 py-2 rounded-full text-sm font-medium transition ${
                active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cat-active"
                  className="absolute inset-0 rounded-full bg-[image:var(--gradient-button)] shadow-[0_0_20px_hsl(var(--neon-purple)/0.5)]"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{TAB_LABEL[c]}</span>
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-2">
        {SUBGENRE_TABS.map((s) => {
          const active = s === subgenre;
          return (
            <button
              key={s}
              onClick={() => setSubgenre(s)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                active
                  ? "border-neon-cyan text-neon-cyan bg-neon-cyan/10 shadow-[0_0_18px_hsl(var(--neon-cyan)/0.3)]"
                  : "border-border/60 text-muted-foreground hover:text-foreground hover:border-foreground/40"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryTabs;