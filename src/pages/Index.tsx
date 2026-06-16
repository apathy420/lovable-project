import { useMemo, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoryTabs, { type Category, type SubgenreTab } from "@/components/CategoryTabs";
import FilterPanel, { type Filters } from "@/components/FilterPanel";
import ContentGrid from "@/components/ContentGrid";
import DetailModal from "@/components/DetailModal";
import Footer from "@/components/Footer";
import { content, type ContentItem } from "@/data/content";

const Index = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [subgenre, setSubgenre] = useState<SubgenreTab>("All");
  const [filters, setFilters] = useState<Filters>({
    yearMin: 2020,
    yearMax: 2026,
    ratingMin: 6.5,
    sort: "rating",
  });
  const [selected, setSelected] = useState<ContentItem | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = content.filter((c) => {
      if (c.year < filters.yearMin || c.year > filters.yearMax) return false;
      if (c.imdbRating < filters.ratingMin) return false;
      if (category !== "All" && c.type !== category) return false;
      if (subgenre !== "All" && !c.subgenres.includes(subgenre)) return false;
      if (q && !c.title.toLowerCase().includes(q) && !c.description.toLowerCase().includes(q) && !c.subgenres.some(s => s.toLowerCase().includes(q))) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (filters.sort === "newest") return b.year - a.year || b.imdbRating - a.imdbRating;
      if (filters.sort === "rating") return b.imdbRating - a.imdbRating;
      return b.popularity - a.popularity;
    });
    return list;
  }, [query, category, subgenre, filters]);

  const scrollToGrid = () => gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  const onExplore = () => {
    setCategory("All");
    setSubgenre("All");
    scrollToGrid();
  };
  const onTopRated = () => {
    setFilters({ ...filters, sort: "rating" });
    scrollToGrid();
  };

  const related = useMemo(() => {
    if (!selected) return [];
    return content
      .filter((c) =>
        c.id !== selected.id &&
        c.subgenres.some((s) => selected.subgenres.includes(s)),
      )
      .sort((a, b) => b.imdbRating - a.imdbRating)
      .slice(0, 3);
  }, [selected]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        items={content}
        query={query}
        setQuery={setQuery}
        onSelect={(i) => setSelected(i)}
      />
      <main className="flex-1">
        <HeroSection onExplore={onExplore} onTopRated={onTopRated} />

        <section ref={gridRef} className="container py-16 scroll-mt-24">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
            <div>
              <p className="font-display text-xs uppercase tracking-widest text-neon-cyan">The Catalogue</p>
              <h2 className="font-display text-3xl sm:text-4xl font-black mt-1">
                Tune the <span className="neon-text">signal</span>.
              </h2>
            </div>
          </div>

          <div className="mb-8">
            <CategoryTabs
              category={category}
              setCategory={setCategory}
              subgenre={subgenre}
              setSubgenre={setSubgenre}
            />
          </div>

          <div className="grid lg:grid-cols-[280px_1fr] gap-6">
            <FilterPanel filters={filters} setFilters={setFilters} resultCount={filtered.length} />
            <ContentGrid items={filtered} onSelect={(i) => setSelected(i)} />
          </div>
        </section>
      </main>
      <Footer />
      <DetailModal
        item={selected}
        onClose={() => setSelected(null)}
        related={related}
        onSelect={(i) => setSelected(i)}
      />
    </div>
  );
};

export default Index;
