import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import SearchBar from "./SearchBar";
import type { ContentItem } from "@/data/content";

interface Props {
  items: ContentItem[];
  onSelect: (item: ContentItem) => void;
  query: string;
  setQuery: (q: string) => void;
}

const Navbar = ({ items, onSelect, query, setQuery }: Props) => (
  <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/70 border-b border-border/60">
    <div className="container flex items-center gap-4 py-4">
      <motion.a
        href="#top"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 shrink-0"
      >
        <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan shadow-[0_0_20px_hsl(var(--neon-purple)/0.6)]">
          <Sparkles className="h-5 w-5 text-background" />
        </span>
        <span className="font-display text-lg sm:text-xl font-bold tracking-wide">
          <span className="neon-text">SciFi</span>{" "}
          <span className="text-foreground">Mindbend</span>
        </span>
      </motion.a>
      <div className="flex-1 max-w-xl ml-auto">
        <SearchBar items={items} value={query} onChange={setQuery} onSelect={onSelect} />
      </div>
    </div>
  </header>
);

export default Navbar;