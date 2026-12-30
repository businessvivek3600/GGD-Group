"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ExternalLink } from "lucide-react";
import { SiteContent } from "@/lib/types";
import {
  WHY_CHOOSE_VALUES,
  PROCESS_STEPS,
  SERVICE_AREAS,
} from "@/lib/site-data";
import { SiteShell } from "./SiteShell";
import { PageHeader } from "./PageHeader";

interface AboutClientProps {
  content: SiteContent;
}

const STRUCTURE_STORIES = [
  {
    num: "01",
    tag: "Family Homes",
    title: "Australian Brick Houses & Brick Veneer",
    image: "/images/ggd-residence-dusk.jpg",
    alt: "Contemporary two-storey Australian brick residence at dusk",
    body: "Most of the homes across Park Ridge, Logan and Greater Brisbane are built to withstand harsh summer sun, sudden storms and decades of family life. We lay external brick veneer walls, window sills, lintel courses, garage jambs and matching alfresco piers with disciplined string-line alignment so every elevation reads straight and clean.",
    points: [
      "Single & double-storey family homes",
      "Brick veneer around timber or steel frames",
      "Window & door opening sills, reveals & weep holes",
    ],
  },
  {
    num: "02",
    tag: "Acreage & Rural",
    title: "Rural Brick Farmhouses & Verandah Columns",
    image: "/images/ggd-bricklayer-craft.jpg",
    alt: "Close-up of bricklayer laying clay brick along a taut string line",
    body: "Across acreage pockets like Greenbank, Jimboomba and the Scenic Rim edge, brick farmhouses combine timeless clay character with practical durability. We construct solid external brickwork, wide wrap-around verandah brick columns, driveway entrance gate piers, low garden walls and masonry returns suited to country Queensland blocks.",
    points: [
      "Full wrap-around farmhouse brickwork",
      "Verandah, patio & portico brick columns",
      "Acreage driveway entrance piers & front walls",
    ],
  },
  {
    num: "03",
    tag: "Local Business & Outbuildings",
    title: "Local Brick Stores, Garages & Farm Sheds",
    image: "/images/ggd-residence-dusk.jpg",
    alt: "Clean Australian brick masonry facade and structural piers",
    body: "GGD GROUP focuses on real, practical brick and blockwork—not skyscraper towers. We work with local builders and property owners on neighbourhood corner stores, small retail shopfronts, workshops, double garages and concrete blockwork farm sheds where straight jambs, clean control joints and hard-wearing finishes matter.",
    points: [
      "Low-rise retail shopfronts & local stores",
      "Concrete blockwork (CMU) garages & sheds",
      "Rear storage enclosures & boundary walls",
    ],
  },
  {
    num: "04",
    tag: "Additions & Restoration",
    title: "Extensions, Boundary Walls, Repairs & Repointing",
    image: "/images/ggd-bricklayer-craft.jpg",
    alt: "Trowel spreading consistent grey mortar for bricklaying and repairs",
    body: "When an existing brick home needs extra space, a weathered wall needs repointing, or a damaged pier needs rebuilding, careful matching makes all the difference. We source the closest available brick and blend mortar colour and joint profile cleanly so additions, front fences and repairs sit naturally alongside the original masonry.",
    points: [
      "Rear home extensions & room additions",
      "Front boundary walls, letterboxes & capped piers",
      "Crack remediation, brick replacement & repointing",
    ],
  },
];

export function AboutClient({ content }: AboutClientProps) {
  const mapsUrl =
    content.googleMapsUrl || "https://maps.app.goo.gl/quAjANc5wnw5mPnM8";

  return (
    <SiteShell content={content} transparentHero>
      <PageHeader
        eyebrow="About GGD GROUP"
        title="More Than Brickwork."
        accent="It's Craftsmanship."
        description="Dedicated exclusively to precision bricklaying, blockwork and architectural masonry for Australian homes, farmhouses, local stores and boundary walls."
        image="/images/ggd-bricklayer-craft.jpg"
      />

      {/* 1. WHO WE ARE */}
      <section className="py-20 lg:py-28 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Who We Are
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              {content.aboutHeading}
            </h2>
            <p className="text-base text-[#3C3A36] leading-relaxed">
              {content.aboutLead}
            </p>
            <p className="text-sm text-[#6B6862] leading-relaxed">
              {content.aboutBody}
            </p>
            <p className="text-sm text-[#6B6862] leading-relaxed">
              We do not overextend into roofing, plumbing, electrical or general high-rise building. By concentrating 100% on bricklaying, concrete blockwork, veneer facades, piers, boundary walls and masonry restoration, our work stays disciplined, straightforward and built to last.
            </p>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#D4CFC5]">
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#141517] mb-2">
                  Our Focus
                </h3>
                <p className="text-xs text-[#6B6862] leading-relaxed">
                  {content.mission}
                </p>
              </div>
              <div>
                <h3 className="font-display text-sm font-bold uppercase tracking-[0.12em] text-[#141517] mb-2">
                  Quality Standard
                </h3>
                <p className="text-xs text-[#6B6862] leading-relaxed">
                  {content.qualityCommitment}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#D4CFC5] aspect-[4/3] bg-[#141517] shadow-lg">
              <img
                src="/images/ggd-residence-dusk.jpg"
                alt="Completed Australian brick residence with piers at dusk"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-white border border-[#D4CFC5] p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F5E3F] font-semibold">
                  Base
                </p>
                <p className="font-display text-sm font-semibold text-[#141517] mt-1">
                  Park Ridge QLD
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#D4CFC5] p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F5E3F] font-semibold">
                  Trade
                </p>
                <p className="font-display text-sm font-semibold text-[#141517] mt-1">
                  Brick &amp; Block Only
                </p>
              </div>
              <div className="rounded-xl bg-white border border-[#D4CFC5] p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F5E3F] font-semibold">
                  Focus
                </p>
                <p className="font-display text-sm font-semibold text-[#141517] mt-1">
                  Homes &amp; Farms
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. AUSTRALIAN BRICKWORK WE BUILD — Long Alternating Editorial Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Built for Australian Living
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              Houses, Farmhouses, Stores &amp;{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Everyday Masonry.
              </span>
            </h2>
            <p className="mt-4 text-sm text-[#6B6862] leading-relaxed">
              Practical, durable brickwork designed for suburban family lots, rural acreage properties and low-rise local business sites across South East Queensland.
            </p>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {STRUCTURE_STORIES.map((story, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <div
                  key={story.num}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                  >
                    <div className="rounded-2xl overflow-hidden border border-[#D4CFC5] aspect-[16/10] bg-[#141517]">
                      <img
                        src={story.image}
                        alt={story.alt}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      reversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-display text-sm font-bold text-[#8F5E3F]">
                        {story.num}
                      </span>
                      <span className="h-[1px] w-6 bg-[#D4CFC5]" />
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B6862] font-medium">
                        {story.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[#141517]">
                      {story.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#4B4843] leading-relaxed">
                      {story.body}
                    </p>
                    <ul className="space-y-2.5 pt-2">
                      {story.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-sm text-[#141517]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#D89A3C] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CRAFT & SITE STANDARDS — Dark Obsidian */}
      <section className="py-20 lg:py-28 masonry-grid-dark text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D89A3C]">
              Craft &amp; Safety
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em]">
              Clean Lines From{" "}
              <span className="font-editorial italic font-normal text-[#E5AC4E]">
                First Course Up.
              </span>
            </h2>
            <p className="text-sm text-white/70 leading-relaxed">
              {content.safetyCommitment}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {[
                { label: "Alignment", val: "String-line, plumb & level" },
                { label: "Joints", val: "Even 10mm tooling" },
                { label: "Cavities", val: "Clean ties & damp-proof" },
                { label: "Handover", val: "Washed & tidy site" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/5 border border-white/10 p-4"
                >
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#D89A3C] font-semibold">
                    {item.label}
                  </p>
                  <p className="text-xs text-white/85 mt-1">{item.val}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/10] bg-[#1C1E21]">
              <img
                src="/images/ggd-bricklayer-craft.jpg"
                alt="Precision mortar laying and string-line brick alignment"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK — Hairline Grid */}
      <section className="py-20 lg:py-24 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
              Our Working Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#141517] mt-2">
              Six Clear Steps From Quote to Handover.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4CFC5]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-7 border-r border-b border-[#D4CFC5] bg-[#F3F1EC] hover:bg-white transition-colors"
              >
                <span className="font-display text-2xl font-light text-[#8F5E3F]">
                  {step.number}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#141517] mt-3">
                  {step.title}
                </h3>
                <p className="text-xs text-[#6B6862] mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES */}
      <section className="py-20 bg-[#141517] text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D89A3C]">
              Core Values
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium mt-2">
              How We Work On Every Site.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_VALUES.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl bg-[#1C1E21] border border-white/10 p-6 space-y-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#D89A3C]" />
                <h3 className="font-display text-lg font-medium">{v.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCAL QUEENSLAND BASE & CTA */}
      <section className="py-20 bg-[#E5E0D7]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
              Local Queensland Base
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141517]">
              Serving Park Ridge, Logan &amp; Surrounding Suburbs.
            </h2>
            <p className="text-sm text-[#4B4843] leading-relaxed">
              Operating from <strong>{content.address}, {content.suburbStatePostcode}</strong>. We welcome residential, rural acreage and local commercial brickwork enquiries across the suburbs listed below.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area.slug}
                  className="inline-flex items-center gap-1 rounded-full bg-white border border-[#D4CFC5] px-3 py-1 text-xs text-[#141517]"
                >
                  <MapPin className="w-3 h-3 text-[#D89A3C]" />
                  {area.name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#141517]/25 hover:border-[#141517] text-[#141517] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
