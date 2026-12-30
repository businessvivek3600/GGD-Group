"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Project, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { PageHeader } from "./PageHeader";

interface ProjectsClientProps {
  content: SiteContent;
  projects: Project[];
}

const CATEGORIES = [
  "All",
  "Residential Brickwork",
  "Commercial Brickwork",
  "Architectural Brickwork",
  "Blockwork",
  "Feature Walls",
  "Repairs and Restoration",
];

export function ProjectsClient({ content, projects }: ProjectsClientProps) {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <SiteShell content={content} transparentHero>
      <PageHeader
        eyebrow="Selected Work"
        title="Built with Purpose."
        accent="Finished with Precision."
        description="Architectural brickwork and masonry reference studies. Genuine completed company projects are added via the Admin CMS."
      />

      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active === cat
                    ? "bg-[#141517] text-white border-[#141517]"
                    : "bg-white text-[#4B4843] border-[#D4CFC5] hover:border-[#D89A3C]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group rounded-2xl overflow-hidden border border-[#D4CFC5] hover:border-[#D89A3C] bg-white transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141517]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {project.isPlaceholder && (
                    <span className="absolute top-4 left-4 rounded-full bg-[#141517]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[9.5px] uppercase tracking-[0.16em] text-[#E5AC4E] font-medium">
                      Illustrative Study
                    </span>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-[0.18em] text-[#8F5E3F] font-semibold">
                      {project.category}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#141517] mt-1 group-hover:text-[#8F5E3F] transition-colors">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#6B6862] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E5E0D7] flex items-center justify-between text-xs">
                    <span className="text-[#6B6862]">{project.location}</span>
                    <span className="font-semibold text-[#141517] inline-flex items-center gap-1">
                      View Project <ArrowUpRight className="w-3.5 h-3.5 text-[#D89A3C]" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
