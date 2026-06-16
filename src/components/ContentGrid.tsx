import { AnimatePresence } from "framer-motion";
import ContentCard from "./ContentCard";
import type { ContentItem } from "@/data/content";

interface Props {
  items: ContentItem[];
  onSelect: (i: ContentItem) => void;
}

const ContentGrid = ({ items, onSelect }: Props) => {
  if (items.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center">
        <p className="font-display text-lg text-foreground">No signals detected.</p>
        <p className="text-sm text-muted-foreground mt-2">Loosen your filters to surface more transmissions.</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} onClick={() => onSelect(item)} />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ContentGrid;