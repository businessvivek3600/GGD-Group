"use client";

import { useState, useMemo } from "react";
import { ArrowRight, Layers, MapPin, Search, X, FolderOpen } from "lucide-react";
import { Project, Service, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { ProjectModal } from "./ProjectModal";
import { QuoteModal } from "./QuoteModal";

type SortOption = "newest" | "oldest" | "title";

export function ProjectsClient({
  content,
  projects,
  services,
}: {
  content: SiteContent;
  projects: Project[];
  services: Service[];
}) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = projects.filter((p) => {
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "oldest") return a.year.localeCompare(b.year);
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return b.year.localeCompare(a.year);
    });
  }, [projects, activeCategory, searchQuery, sortBy]);

  const hasActiveFilters = activeCategory !== "All" || searchQuery.trim() !== "";

  const clearFilters = () => {
    setActiveCategory("All");
    setSearchQuery("");
    setSortBy("newest");
  };

  const openQuote = (srv?: string) => {
    setQuoteService(srv || services[0]?.title || "Residential Construction");
    setQuoteOpen(true);
  };

  return (
    <SiteShell content={content} onOpenQuote={openQuote}>
      {/* Hero */}
      <section className="bg-[#141517] text-white blueprint-grid-dark border-b border-white/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-8 bg-[#C59D3F]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C59D3F]">
              Portfolio &amp; Case Studies
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium max-w-3xl leading-[1.08]">
            Projects Built With Precision
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl text-[15px] leading-relaxed">
            Explore our residential, commercial, renovation, civil engineering,
            and architectural construction works. Select any project to inspect
            full scope, gallery imagery, and interactive Before &amp; After
            comparisons.
          </p>
        </div>
      </section>

      {/* Search, Sort & Filter Bar + Gallery */}
      <section className="py-14 lg:py-20 bg-[#FCFBF8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-6">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#7A7E85] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by project, suburb, or category..."
                aria-label="Search projects"
                className="w-full bg-white border border-[#E6E0D3] focus:border-[#141517] pl-10 pr-9 py-2.5 text-sm outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A7E85] hover:text-[#141517] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-[#5A5F66]">
                {filtered.length} {filtered.length === 1 ? "project" : "projects"}
              </span>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="project-sort"
                  className="text-[11px] uppercase tracking-[0.16em] text-[#5A5F66]"
                >
                  Sort:
                </label>
                <select
                  id="project-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="bg-white border border-[#E6E0D3] focus:border-[#141517] px-3 py-2 text-xs uppercase tracking-[0.12em] outline-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="title">Title (A–Z)</option>
                </select>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[11px] uppercase tracking-[0.16em] text-[#B48A2C] hover:text-[#141517] underline underline-offset-4 cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 pb-9 border-b border-[#E6E0D3]">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold border transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#141517] text-[#C59D3F] border-[#141517]"
                    : "bg-white text-[#5A5F66] border-[#E6E0D3] hover:border-[#141517] hover:text-[#141517]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid or Empty State */}
          {filtered.length === 0 ? (
            <div className="mt-12 bg-white border border-[#E6E0D3] p-12 text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-[#EFECE5] text-[#5A5F66] flex items-center justify-center">
                <FolderOpen className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <h2 className="font-display text-2xl text-[#141517]">
                No matching projects found
              </h2>
              <p className="text-sm text-[#5A5F66] max-w-md mx-auto">
                Try adjusting your search keywords or selecting a different
                project category.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-2 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect project: ${project.title}`}
                  className="group cursor-pointer bg-white border border-[#E6E0D3] hover:border-[#141517] transition-all duration-300 flex flex-col hover:shadow-[0_12px_30px_rgba(18,20,23,0.06)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#141517]">
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {project.beforeImageUrl && project.afterImageUrl && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#141517]/90 text-[#C59D3F] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                        <Layers className="w-3 h-3" /> Before &amp; After
                      </span>
                    )}
                    <span className="absolute bottom-3 right-3 bg-[#141517]/80 text-white text-[10px] uppercase tracking-[0.16em] px-2.5 py-1">
                      {project.year}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#B48A2C] font-semibold">
                        {project.category}
                      </p>
                      <h2 className="mt-1.5 font-display text-2xl font-medium text-[#141517] group-hover:text-[#B48A2C] transition-colors">
                        {project.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#5A5F66] leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#ECE8E0] flex items-center justify-between text-xs text-[#5A5F66]">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#B48A2C]" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.16em] text-[10px] text-[#141517] group-hover:text-[#B48A2C]">
                        Inspect <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(srv) => openQuote(srv)}
      />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={quoteService}
        services={services.map((s) => s.title)}
      />
    </SiteShell>
  );
}
