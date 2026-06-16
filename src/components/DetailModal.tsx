import { AnimatePresence, motion } from "framer-motion";
import { Play, Star, X, Tv, Telescope } from "lucide-react";
import { useEffect } from "react";
import type { ContentItem } from "@/data/content";

interface Props {
  item: ContentItem | null;
  onClose: () => void;
  related: ContentItem[];
  onSelect: (i: ContentItem) => void;
}

const DetailModal = ({ item, onClose, related, onSelect }: Props) => {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto glass rounded-t-3xl sm:rounded-3xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-background/70 border border-border/60 flex items-center justify-center hover:bg-background"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="h-52 sm:h-64 w-full relative" style={{ background: item.image }}>
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="font-display text-xs uppercase tracking-widest text-neon-cyan">
                  {item.type} · {item.year}
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-black text-foreground">
                  {item.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon-purple/20 text-neon-cyan font-display text-sm">
                  <Star className="h-4 w-4 fill-current" /> IMDb {item.imdbRating.toFixed(1)}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full glass text-xs">
                  {item.type === "TV Series" ? <Tv className="h-3 w-3" /> : <Telescope className="h-3 w-3" />}
                  {item.type}
                </span>
                <span className="inline-flex items-center px-3 py-1.5 rounded-full glass text-xs">
                  Popularity {item.popularity}
                </span>
              </div>

              <p className="text-base text-foreground/90 leading-relaxed">{item.synopsis}</p>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <h4 className="font-display text-xs uppercase tracking-widest text-neon-cyan mb-2">Subgenres</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {item.subgenres.map((s) => (
                      <span key={s} className="px-2 py-1 rounded-md text-xs border border-border/60 text-muted-foreground">{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-display text-xs uppercase tracking-widest text-neon-cyan mb-2">Mind-bending elements</h4>
                  <ul className="space-y-1">
                    {item.mindBendingElements.map((m) => (
                      <li key={m} className="text-sm text-foreground/85 flex gap-2"><span className="text-neon-purple">▹</span> {m}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[image:var(--gradient-button)] text-primary-foreground font-semibold shadow-[var(--shadow-glow)] hover:scale-[1.02] transition">
                <Play className="h-4 w-4" /> Watch Now
              </button>

              {related.length > 0 && (
                <div className="pt-6 border-t border-border/60">
                  <h4 className="font-display text-xs uppercase tracking-widest text-neon-cyan mb-3">Related transmissions</h4>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {related.map((r) => (
                      <button key={r.id} onClick={() => onSelect(r)} className="text-left rounded-xl overflow-hidden glass hover:border-neon-cyan/60 transition">
                        <div className="h-20 w-full" style={{ background: r.image }} />
                        <div className="p-3">
                          <p className="text-sm font-medium text-foreground line-clamp-1">{r.title}</p>
                          <p className="text-xs text-muted-foreground">{r.year} · ★ {r.imdbRating.toFixed(1)}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DetailModal;