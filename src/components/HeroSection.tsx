import { motion } from "framer-motion";
import { Compass, Star } from "lucide-react";

interface Props {
  onExplore: () => void;
  onTopRated: () => void;
}

const HeroSection = ({ onExplore, onTopRated }: Props) => (
  <section id="top" className="relative overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-50" />
    <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-neon-purple/30 blur-3xl animate-float" />
    <div
      className="absolute -bottom-40 -right-32 h-[520px] w-[520px] rounded-full bg-neon-cyan/20 blur-3xl animate-float"
      style={{ animationDelay: "2s" }}
    />
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />

    <div className="container relative py-24 md:py-36 lg:py-44">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium tracking-widest uppercase text-neon-cyan"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan animate-pulse" />
        Curated · 2020 — 2026 · IMDb 6.5+
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight"
      >
        Where <span className="neon-text">Reality</span>
        <br />Breaks Down.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 max-w-2xl text-base sm:text-lg text-muted-foreground"
      >
        A discovery engine for mind-bending sci-fi. Time loops, parallel selves,
        rogue AIs and cosmic horrors — every title hand-picked, scored, and
        ready to break your brain.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-10 flex flex-wrap gap-4"
      >
        <button
          onClick={onExplore}
          className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-primary-foreground bg-[image:var(--gradient-button)] shadow-[var(--shadow-glow)] hover:scale-[1.03] active:scale-[0.98] transition-transform"
        >
          <Compass className="h-4 w-4" /> Explore the Multiverse
        </button>
        <button
          onClick={onTopRated}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-foreground glass hover:border-neon-cyan/80 hover:shadow-[0_0_24px_hsl(var(--neon-cyan)/0.35)] transition"
        >
          <Star className="h-4 w-4 text-neon-cyan" /> Top Rated
        </button>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;