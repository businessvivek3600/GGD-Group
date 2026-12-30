import { Metadata } from "next";
import { readDb } from "@/lib/db";
import { SiteShell } from "@/components/SiteShell";
import { PageHeader } from "@/components/PageHeader";
import { SiteVideosSection } from "@/components/SiteVideosSection";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Visual gallery of GGD GROUP PTY LTD bricklaying reference imagery and real on-site video footage.",
};

export const dynamic = "force-dynamic";

const GALLERY_IMAGES = [
  {
    src: "/images/ggd-residence-dusk.jpg",
    title: "Contemporary Two-Storey Brick Residence",
    tag: "Reference Study",
  },
  {
    src: "/images/ggd-bricklayer-craft.jpg",
    title: "Close-Up Trowel & String-Line Alignment",
    tag: "Craftsmanship",
  },
  {
    src: "/images/about-studio.jpg",
    title: "Modern Architectural Block & Facade Context",
    tag: "Reference Study",
  },
  {
    src: "/images/project-civil.jpg",
    title: "Drawing & Masonry Scope Review",
    tag: "Process",
  },
];

export default function GalleryPage() {
  const db = readDb();
  return (
    <SiteShell content={db.siteContent} transparentHero>
      <PageHeader
        eyebrow="Visual Archive"
        title="Brickwork &"
        accent="Site Gallery."
        description="A curated showcase of architectural bricklaying reference studies and genuine on-site video clips."
      />
      <section className="py-20 bg-[#F3F1EC]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <figure
              key={img.src}
              className="rounded-2xl overflow-hidden border border-[#D4CFC5] bg-white"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#141517]">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <figcaption className="p-5 flex items-center justify-between gap-4">
                <span className="font-display text-base font-medium text-[#141517]">
                  {img.title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#8F5E3F] font-semibold shrink-0">
                  {img.tag}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <SiteVideosSection />
    </SiteShell>
  );
}
