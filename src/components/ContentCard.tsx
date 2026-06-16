import { motion } from "framer-motion";
import { Play, Star, Tv, Telescope } from "lucide-react";
import type { ContentItem } from "@/data/content";

interface Props {
  item: ContentItem;
  onClick: () => void;
}

const ContentCard = ({ item, onClick }: Props) => {
  const Icon = item.type === "TV Series" ? Tv : Telescope;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="group text-left glass rounded-2xl overflow-hidden flex flex-col hover:border-neon-purple/60 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.35)] transition"
    >
      <div className="relative h-44 w-full" style={{ background: item.image }}>
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
        <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-display font-bold bg-background/70 text-neon-cyan backdrop-blur">
          <Star className="h-3 w-3 fill-current" /> {item.imdbRating.toFixed(1)}
        </div>
        <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-background/70 text-muted-foreground backdrop-blur">
          <Icon className="h-3 w-3" /> {item.type}
        </div>
        <span className="absolute bottom-3 left-3 font-display text-xs text-foreground/80 tracking-widest">{item.year}</span>
      </div>
      <div className="p-4 flex-1 flex flex-col gap-3">
        <h3 className="font-display text-base font-bold text-foreground leading-snug line-clamp-1 group-hover:neon-text transition">
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {item.subgenres.slice(0, 2).map((s) => (
            <span key={s} className="px-2 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-wider border border-border/60 text-muted-foreground">
              {s}
            </span>
          ))}
        </div>
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-neon-cyan opacity-90 group-hover:opacity-100">
          <Play className="h-4 w-4" /> Watch Now
        </span>
      </div>
    </motion.button>
  );
};

export default ContentCard;