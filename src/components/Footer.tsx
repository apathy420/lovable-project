import { Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="mt-24 border-t border-border/60 bg-background/40">
    <div className="container py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="flex items-center gap-2">
        <span className="h-8 w-8 rounded-md bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-background" />
        </span>
        <div>
          <p className="font-display font-bold">
            <span className="neon-text">SciFi</span> Mindbend
          </p>
          <p className="text-xs text-muted-foreground">
            Curated by humans. Verified against IMDb. © {new Date().getFullYear()}
          </p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground max-w-sm">
        A discovery layer — not a streamer. Availability varies by region.
        Ratings reflect IMDb at time of curation.
      </p>
    </div>
  </footer>
);

export default Footer;