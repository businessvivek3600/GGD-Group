"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Minus,
  MapPin,
  ExternalLink,
  Ruler,
  Award,
  Layers,
  MessageSquare,
  ClipboardCheck,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Quote,
} from "lucide-react";
import { Project, Service, SiteContent, Testimonial } from "@/lib/types";
import {
  PROCESS_STEPS,
  BRICK_MATERIALS,
  SERVICE_AREAS,
  FAQ_ITEMS,
  CRAFTSMANSHIP_POINTS,
  WHY_CHOOSE_VALUES,
} from "@/lib/site-data";
import { SiteShell } from "./SiteShell";
import { CinematicHero } from "./CinematicHero";
import { BeforeAfterSlider } from "./BeforeAfterSlider";
import { SiteVideosSection } from "./SiteVideosSection";
import { QuoteModal } from "./QuoteModal";

interface HomeClientProps {
  content: SiteContent;
  services: Service[];
  projects: Project[];
  testimonials: Testimonial[];
}

const VALUE_ICONS = {
  Ruler,
  Award,
  Layers,
  MessageSquare,
  ClipboardCheck,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} as const;

const PROJECT_CATEGORIES = [
  "All",
  "Residential Brickwork",
  "Commercial Brickwork",
  "Architectural Brickwork",
  "Blockwork",
  "Feature Walls",
  "Repairs and Restoration",
];

export function HomeClient({
  content,
  services,
  projects,
  testimonials,
}: HomeClientProps) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string | undefined>(undefined);
  const [activeCraftId, setActiveCraftId] = useState(CRAFTSMANSHIP_POINTS[0].id);
  const [activeMaterialId, setActiveMaterialId] = useState(BRICK_MATERIALS[0].id);
  const [activeCategory, setActiveCategory] = useState("All");
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const openQuote = (srv?: string) => {
    setQuoteService(srv);
    setQuoteOpen(true);
  };

  const serviceTitles = services.map((s) => s.title);
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const activeCraft =
    CRAFTSMANSHIP_POINTS.find((c) => c.id === activeCraftId) ||
    CRAFTSMANSHIP_POINTS[0];
  const activeMaterial =
    BRICK_MATERIALS.find((m) => m.id === activeMaterialId) ||
    BRICK_MATERIALS[0];
  const mapsUrl =
    content.googleMapsUrl || "https://maps.app.goo.gl/quAjANc5wnw5mPnM8";

  return (
    <SiteShell content={content} onOpenQuote={openQuote} transparentHero>
      {/* 1. CINEMATIC 4-SCENE HERO */}
      <CinematicHero onOpenQuote={() => openQuote()} />

      {/* 2. COMPANY INTRODUCTION — Split-Screen (Alabaster Light) */}
      <section
        id="introduction"
        className="py-20 lg:py-28 bg-[#F3F1EC] border-b border-[#D4CFC5] scroll-mt-20"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                The Art of Bricklaying
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.03] text-[#141517]">
              More Than Brickwork.{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                It&apos;s Craftsmanship.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#3C3A36] leading-relaxed font-normal max-w-xl">
              {content.aboutLead}
            </p>
            <p className="text-sm sm:text-[15px] text-[#6B6862] leading-relaxed max-w-xl">
              {content.aboutBody}
            </p>

            {/* Clean honest focus indicators — NO fabricated numbers */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-[#D4CFC5]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6862] mb-1">
                  Specialty
                </p>
                <p className="font-display text-sm font-semibold text-[#141517]">
                  Brick &amp; Blockwork Only
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6862] mb-1">
                  Base
                </p>
                <p className="font-display text-sm font-semibold text-[#141517]">
                  Park Ridge, QLD 4125
                </p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6862] mb-1">
                  Clients
                </p>
                <p className="font-display text-sm font-semibold text-[#141517]">
                  Residential &amp; Commercial
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Learn More About GGD
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Overlapping Architectural Photography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative pb-10 sm:pb-14"
          >
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#D4CFC5] shadow-[0_24px_60px_rgba(20,21,23,0.12)] bg-[#141517]">
              <img
                src="/images/ggd-bricklayer-craft.jpg"
                alt="Bricklayer laying clay brick with steel trowel along string line"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlapping lower-left detail frame */}
            <div className="hidden sm:block absolute left-4 lg:-left-8 bottom-0 w-52 lg:w-64 aspect-[16/10] rounded-xl overflow-hidden border-4 border-[#F3F1EC] shadow-2xl bg-[#141517]">
              <img
                src="/images/ggd-residence-dusk.jpg"
                alt="Completed Australian brick residence at dusk"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Small architectural corner label */}
            <div className="absolute right-4 sm:right-6 bottom-12 sm:bottom-16 rounded-full bg-[#141517]/88 backdrop-blur-md border border-white/15 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#E5AC4E] font-medium">
              27.70° S · Park Ridge QLD
            </div>
          </motion.div>
        </div>

        {/* Australian Brick Structure Types Strip */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 mt-16 lg:mt-24 pt-12 border-t border-[#D4CFC5]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#141517]">
              Brick Structures We Build Across{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Queensland.
              </span>
            </h3>
            <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#6B6862]">
              No High-Rise Towers · Pure Masonry Focus
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                title: "Australian Brick Houses",
                desc: "Single and double-storey family homes, brick veneer facades, window sills and crisp garage jambs.",
              },
              {
                num: "02",
                title: "Rural Brick Farmhouses",
                desc: "Acreage homes with wrap-around verandah brick columns, chimney stacks, garden walls and gate piers.",
              },
              {
                num: "03",
                title: "Local Stores & Shopfronts",
                desc: "Corner shops, bakeries, small retail buildings and low-rise business premises in hard-wearing brick.",
              },
              {
                num: "04",
                title: "Garages & Blockwork Sheds",
                desc: "Concrete masonry blockwork for detached garages, workshops, farm sheds and storage enclosures.",
              },
              {
                num: "05",
                title: "Boundary Walls & Entry Piers",
                desc: "Front brick fences, low garden walls, capped brick pillars and letterbox enclosures.",
              },
              {
                num: "06",
                title: "Alfresco & Courtyard Masonry",
                desc: "Interior brick feature walls, outdoor entertaining walls, BBQ alcoves and matching extensions.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-xl bg-white border border-[#D4CFC5] p-6 space-y-2.5 hover:border-[#D89A3C] transition-colors"
              >
                <span className="text-[10.5px] font-semibold tracking-[0.2em] text-[#8F5E3F]">
                  {item.num}
                </span>
                <h4 className="font-display text-lg font-semibold text-[#141517]">
                  {item.title}
                </h4>
                <p className="text-xs text-[#6B6862] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BRICKLAYING SERVICES — Architectural Image-Led Grid */}
      <section
        id="services"
        className="py-20 lg:py-28 bg-[#FFFFFF] border-b border-[#D4CFC5]"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[1px] w-8 bg-[#D89A3C]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                  What We Do
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
                Expert Brickwork.{" "}
                <span className="font-editorial italic font-normal text-[#8F5E3F]">
                  Exceptional Results.
                </span>
              </h2>
              <p className="mt-3 text-sm text-[#6B6862] leading-relaxed">
                Twelve specialised bricklaying and concrete blockwork services covering new Australian houses, rural farmhouses, local stores, boundary walls, piers and matched mortar restoration.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] hover:text-[#8F5E3F] transition-colors shrink-0"
            >
              View All {services.length} Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((srv, idx) => (
              <Link
                key={srv.id}
                href={`/services/${srv.slug}`}
                className="group relative flex flex-col rounded-2xl overflow-hidden border border-[#E5E0D7] hover:border-[#D89A3C] bg-[#F3F1EC] transition-all duration-300"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141517]">
                  <img
                    src={srv.imageUrl}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/75 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#141517]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#E5AC4E]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#141517] group-hover:text-[#8F5E3F] transition-colors">
                      {srv.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6B6862] leading-relaxed">
                      {srv.shortDescription}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#D4CFC5] flex items-center justify-between text-xs font-semibold uppercase tracking-[0.14em] text-[#141517]">
                    <span>Explore Service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#D89A3C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Remaining 6 services compact hairline index */}
          {services.length > 6 && (
            <div className="mt-10 pt-8 border-t border-[#D4CFC5] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {services.slice(6).map((srv, idx) => (
                <Link
                  key={srv.id}
                  href={`/services/${srv.slug}`}
                  className="group flex items-center justify-between py-3 border-b border-[#E5E0D7] hover:border-[#D89A3C] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="text-[11px] font-medium text-[#8F5E3F]">
                      {String(idx + 7).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base font-medium text-[#141517] group-hover:text-[#8F5E3F] truncate transition-colors">
                      {srv.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#9A968F] group-hover:text-[#D89A3C] shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          )}

          {/* Homeowner & Builder Partnership Strip */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#F3F1EC] border border-[#D4CFC5] p-7 sm:p-8 space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#8F5E3F] font-semibold">
                For Homeowners &amp; Acreage Properties
              </span>
              <h3 className="font-display text-2xl font-medium text-[#141517]">
                New Homes, Extensions, Boundary Walls &amp; Repairs
              </h3>
              <p className="text-sm text-[#6B6862] leading-relaxed">
                Straightforward advice from quote to clean-up. Whether you are building a family brick house, adding farmhouse verandah piers, or matching bricks on an existing home extension, we keep communication clear and practical.
              </p>
            </div>
            <div className="rounded-2xl bg-[#141517] text-white p-7 sm:p-8 space-y-3">
              <span className="text-[10.5px] uppercase tracking-[0.2em] text-[#D89A3C] font-semibold">
                For Local Builders &amp; Contractors
              </span>
              <h3 className="font-display text-2xl font-medium text-white">
                Reliable Brick &amp; Block Packages On Schedule
              </h3>
              <p className="text-sm text-white/70 leading-relaxed">
                Available for labour-only or coordinated supply-and-lay scopes across houses, low-rise local stores, garages and blockwork sheds—working accurately to plans, string lines and builder stage schedules.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED BRICKWORK VIDEO SPOTLIGHT (Framed at crisp native scale) */}
      <section className="py-20 lg:py-24 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4CFC5] bg-[#141517] shadow-[0_24px_60px_rgba(20,21,23,0.16)] max-w-[440px] mx-auto">
              <video
                src="/videos/ggd-site-work-2.mp4"
                poster="/images/ggd-bricklayer-craft.jpg"
                controls
                muted
                loop
                autoPlay
                playsInline
                className="w-full aspect-[4/5] object-cover"
              />
              <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-[#141517]/80 backdrop-blur-md border border-white/15 px-3 py-1 text-[9.5px] uppercase tracking-[0.18em] text-[#E5AC4E] font-semibold">
                Live Site Reel
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Watch Our Bricklayers At Work
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              Real Brickwork.{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Real On-Site Craft.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#4B4843] leading-relaxed max-w-2xl">
              Displayed at its crisp natural frame size, this reel captures real masonry progress straight from Queensland building work—no stock skyscraper clips, no artificial staging. From level slab set-out and clean cavity clearance to evenly tooled mortar joints, every course is checked carefully as the wall rises.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  title: "Plumb & String-Line Set-Out",
                  desc: "Corners plumbed accurately before every running-bond course is laid.",
                },
                {
                  title: "Consistent Mortar Bed",
                  desc: "Evenly mixed sand-cement-lime mortar for strong bond and clean tone.",
                },
                {
                  title: "Clean Window & Door Reveals",
                  desc: "Sharp sill brickwork, straight jambs and neat flashing/weep holes.",
                },
                {
                  title: "Tidy Everyday Sites",
                  desc: "Respecting homeowners, neighbours and following trades from day one.",
                },
              ].map((pt) => (
                <div
                  key={pt.title}
                  className="rounded-xl bg-white border border-[#D4CFC5] p-4 space-y-1"
                >
                  <p className="font-display text-sm font-semibold text-[#141517]">
                    {pt.title}
                  </p>
                  <p className="text-xs text-[#6B6862] leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="#site-videos"
                className="inline-flex items-center gap-2 rounded-full bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Watch All 6 Site Reels <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center gap-2 rounded-full border border-[#141517]/25 hover:border-[#D89A3C] text-[#141517] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Discuss Your Project
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE BRICK CRAFTSMANSHIP — Obsidian Dark */}
      <section className="py-20 lg:py-28 masonry-grid-dark text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D89A3C]">
                Anatomy of Quality
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
              Every Brick Has a{" "}
              <span className="font-editorial italic font-normal text-[#E5AC4E]">
                Purpose.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left interactive points */}
            <div className="lg:col-span-4 space-y-2">
              {CRAFTSMANSHIP_POINTS.slice(0, 3).map((pt) => {
                const active = pt.id === activeCraftId;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setActiveCraftId(pt.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? "bg-white/8 border-[#D89A3C]"
                        : "bg-transparent border-white/10 hover:border-white/25"
                    }`}
                  >
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D89A3C]">
                      {pt.index}
                    </span>
                    <h3 className="font-display text-lg font-medium text-white mt-1">
                      {pt.title}
                    </h3>
                    {active && (
                      <p className="text-xs text-white/70 mt-2 leading-relaxed">
                        {pt.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Center Macro Brick Focus */}
            <div className="lg:col-span-4 relative">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#D89A3C]/40 shadow-[0_24px_80px_rgba(0,0,0,0.5)] bg-[#1C1E21]">
                <img
                  src="/images/ggd-bricklayer-craft.jpg"
                  alt="Macro brickwork alignment and mortar detail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/90 via-[#141517]/15 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCraft.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28 }}
                    >
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E5AC4E] font-semibold">
                        Focus {activeCraft.index}
                      </span>
                      <p className="font-display text-xl font-medium text-white mt-1">
                        {activeCraft.title}
                      </p>
                      <p className="text-xs text-white/70 mt-1.5 leading-relaxed">
                        {activeCraft.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Right interactive points */}
            <div className="lg:col-span-4 space-y-2">
              {CRAFTSMANSHIP_POINTS.slice(3).map((pt) => {
                const active = pt.id === activeCraftId;
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() => setActiveCraftId(pt.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                      active
                        ? "bg-white/8 border-[#D89A3C]"
                        : "bg-transparent border-white/10 hover:border-white/25"
                    }`}
                  >
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#D89A3C]">
                      {pt.index}
                    </span>
                    <h3 className="font-display text-lg font-medium text-white mt-1">
                      {pt.title}
                    </h3>
                    {active && (
                      <p className="text-xs text-white/70 mt-2 leading-relaxed">
                        {pt.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED WORK — Projects Showcase with Filter */}
      <section className="py-20 lg:py-28 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[1px] w-8 bg-[#D89A3C]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                  Selected Work
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
                Built with Purpose.{" "}
                <span className="font-editorial italic font-normal text-[#8F5E3F]">
                  Finished with Precision.
                </span>
              </h2>
              <p className="mt-2.5 text-xs text-[#6B6862]">
                Architectural reference studies shown below. Verified client project photography is published via the Admin CMS.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] hover:text-[#8F5E3F] transition-colors shrink-0"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] font-medium tracking-[0.04em] border transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#141517] text-white border-[#141517]"
                    : "bg-white/70 text-[#4B4843] border-[#D4CFC5] hover:border-[#D89A3C]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className={`group rounded-2xl overflow-hidden border border-[#D4CFC5] hover:border-[#D89A3C] bg-white transition-all flex flex-col ${
                  idx === 0 && activeCategory === "All" ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#141517] ${
                    idx === 0 && activeCategory === "All"
                      ? "aspect-[16/9] lg:aspect-[21/10]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/75 via-transparent to-transparent" />
                  {project.isPlaceholder && (
                    <span className="absolute top-4 left-4 rounded-full bg-[#141517]/75 backdrop-blur-md border border-white/15 px-3 py-1 text-[9.5px] uppercase tracking-[0.16em] text-[#E5AC4E] font-medium">
                      Illustrative Study
                    </span>
                  )}
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white">
                    {project.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#141517] group-hover:text-[#8F5E3F] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#6B6862] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#6B6862] pt-3 border-t border-[#E5E0D7]">
                    <span>{project.location}</span>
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

      {/* 6. BEFORE & AFTER TRANSFORMATION — Sandstone */}
      <section className="py-20 lg:py-24 bg-[#E5E0D7] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#8F5E3F]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Transformation
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              From Vision to{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Reality.
              </span>
            </h2>
            <p className="mt-3 text-sm text-[#4B4843] leading-relaxed">
              Drag the handle to compare close-up masonry laying craft with completed architectural brickwork. (Matched client before-and-after sets are added via CMS as projects complete.)
            </p>
          </div>
          <BeforeAfterSlider
            beforeImage="/images/ggd-bricklayer-craft.jpg"
            afterImage="/images/ggd-residence-dusk.jpg"
            beforeLabel="On-Site Craftsmanship"
            afterLabel="Completed Facade Direction"
            title="Illustrative Craft-to-Completion Comparison"
            description="Drag or use arrow keys to inspect"
          />
        </div>
      </section>

      {/* 7. WHY CHOOSE US — Obsidian Dark */}
      <section className="py-20 lg:py-28 bg-[#141517] text-white border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D89A3C]">
                Why GGD Group
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-white">
              Quality You Can See.{" "}
              <span className="font-editorial italic font-normal text-[#E5AC4E]">
                Craftsmanship You Can Trust.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
            {WHY_CHOOSE_VALUES.map((item) => {
              const Icon = VALUE_ICONS[item.icon as keyof typeof VALUE_ICONS] || CheckCircle2;
              return (
                <div
                  key={item.title}
                  className="p-7 border-r border-b border-white/10 hover:bg-white/[0.03] transition-colors space-y-4"
                >
                  <Icon className="w-5 h-5 text-[#D89A3C]" strokeWidth={1.6} />
                  <h3 className="font-display text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. WORKING PROCESS — Hairline Column Grid (inspired by reference video 00:10) */}
      <section className="py-20 lg:py-28 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="h-[1px] w-8 bg-[#D89A3C]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                  How We Work
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
                From First Conversation to{" "}
                <span className="font-editorial italic font-normal text-[#8F5E3F]">
                  Final Brick.
                </span>
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] hover:text-[#8F5E3F] transition-colors"
            >
              Detailed Process <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4CFC5]">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-7 sm:p-8 border-r border-b border-[#D4CFC5] bg-[#F3F1EC] hover:bg-white transition-colors flex flex-col justify-between gap-6"
              >
                <div>
                  <span className="font-display text-3xl font-light text-[#8F5E3F] block mb-4">
                    {step.number}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#141517]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#6B6862] leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-[#8F5E3F] font-medium">
                  {step.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Wide Architectural Strip Image (matching video 00:10 aesthetic) */}
          <div className="mt-8 rounded-2xl overflow-hidden border border-[#D4CFC5] aspect-[21/7] bg-[#141517]">
            <img
              src="/images/project-civil.jpg"
              alt="Reviewing architectural brickwork drawings and plans"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* 9. MATERIALS & BRICK FINISHES */}
      <section className="py-20 lg:py-28 bg-[#E5E0D7] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#8F5E3F]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Illustrative Palette
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              Materials That Define{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Character.
              </span>
            </h2>
            <p className="mt-3 text-xs text-[#595650]">
              Illustrative brick and block finishes only. Specific product supply is confirmed during project quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {BRICK_MATERIALS.map((mat) => {
                const selected = mat.id === activeMaterialId;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setActiveMaterialId(mat.id)}
                    className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      selected
                        ? "bg-[#141517] text-white border-[#141517] shadow-lg"
                        : "bg-[#F3F1EC] text-[#141517] border-[#D4CFC5] hover:border-[#D89A3C]"
                    }`}
                  >
                    {/* Tactile SVG brick bond swatch */}
                    <div
                      className="w-full h-16 rounded-lg mb-3 overflow-hidden relative"
                      style={{ backgroundColor: mat.swatchHex }}
                    >
                      <div
                        className="absolute inset-0 opacity-30"
                        style={{
                          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, ${mat.secondaryHex} 2px, transparent 2px)`,
                          backgroundSize: mat.textureStyle === "block" ? "28px 18px" : "24px 12px",
                        }}
                      />
                    </div>
                    <p className="font-display text-xs font-semibold leading-snug">
                      {mat.name}
                    </p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        selected ? "text-white/60" : "text-[#6B6862]"
                      }`}
                    >
                      {mat.tone}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#141517] text-white p-7 sm:p-8 space-y-5">
              <div
                className="w-full h-36 rounded-xl relative overflow-hidden border border-white/10"
                style={{ backgroundColor: activeMaterial.swatchHex }}
              >
                <div
                  className="absolute inset-0 opacity-35"
                  style={{
                    backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.35) 2px, transparent 2px), linear-gradient(to bottom, rgba(0,0,0,0.4) 3px, transparent 3px)`,
                    backgroundSize:
                      activeMaterial.textureStyle === "block"
                        ? "56px 32px"
                        : "48px 22px",
                  }}
                />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
                  {activeMaterial.finish}
                </p>
                <h3 className="font-display text-2xl font-medium mt-1">
                  {activeMaterial.name}
                </h3>
                <p className="text-sm text-white/70 mt-3 leading-relaxed">
                  {activeMaterial.description}
                </p>
              </div>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                <span className="text-white/50">Common Use</span>
                <span className="text-[#E5AC4E] font-medium text-right">
                  {activeMaterial.application}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. REAL ON-SITE VIDEOS */}
      <SiteVideosSection />

      {/* 11. FULL-WIDTH CINEMATIC BANNER */}
      <section className="relative py-28 sm:py-36 bg-[#141517] text-white overflow-hidden">
        <img
          src="/images/ggd-residence-dusk.jpg"
          alt="Australian brick architecture at twilight"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141517]/92 via-[#141517]/72 to-[#141517]/55" />
        <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-6">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#E5AC4E] font-semibold">
              Start Your Enquiry
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-medium tracking-[-0.03em] leading-[1.02]">
              Strong Foundations.{" "}
              <span className="font-editorial italic font-normal text-[#E5AC4E]">
                Timeless Craftsmanship.
              </span>
            </h2>
            <p className="text-base text-white/78 leading-relaxed">
              Bring your next brickwork or blocklaying project to life with GGD GROUP PTY LTD.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. SERVICE AREAS & MAP */}
      <section className="py-20 lg:py-28 bg-[#F3F1EC] border-b border-[#D4CFC5]">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#D89A3C]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
                Service Areas
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517]">
              Local Craftsmanship.{" "}
              <span className="font-editorial italic font-normal text-[#8F5E3F]">
                Australian Standards.
              </span>
            </h2>
            <p className="text-sm text-[#6B6862] leading-relaxed">
              Based in Park Ridge QLD 4125, we welcome residential and commercial bricklaying enquiries across the surrounding Logan and Greater Brisbane regions.
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <Link
                  key={area.slug}
                  href="/service-areas"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D4CFC5] hover:border-[#D89A3C] px-3.5 py-1.5 text-xs font-medium text-[#141517] transition-colors"
                >
                  <MapPin className="w-3 h-3 text-[#D89A3C]" />
                  {area.name}
                </Link>
              ))}
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#141517] hover:text-[#8F5E3F] transition-colors"
            >
              Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#D4CFC5] bg-white aspect-[16/10] shadow-sm">
            <iframe
              title="GGD GROUP PTY LTD location in Park Ridge QLD"
              src={content.mapEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 13. TESTIMONIALS — Strictly hidden until genuine reviews exist */}
      {testimonials.length > 0 && (
        <section className="py-20 bg-[#141517] text-white border-b border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
            <div className="max-w-xl mb-12">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
                Verified Client Feedback
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-medium mt-2">
                Words From Our Clients.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl bg-[#1C1E21] border border-white/10 p-7 space-y-5"
                >
                  <Quote className="w-6 h-6 text-[#D89A3C]" />
                  <p className="text-sm text-white/80 leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="pt-4 border-t border-white/10">
                    <p className="font-display text-sm font-semibold text-white">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-white/50">
                      {t.clientRole} · {t.projectType}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 14. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F5E3F]">
              FAQs
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#141517] mt-2">
              Common Questions.
            </h2>
          </div>

          <div className="border-t border-[#D4CFC5]">
            {FAQ_ITEMS.slice(0, 8).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border-b border-[#D4CFC5]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-base sm:text-lg font-medium text-[#141517] group-hover:text-[#8F5E3F] transition-colors">
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[#D4CFC5] flex items-center justify-center shrink-0 text-[#141517] group-hover:border-[#D89A3C]">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#D89A3C]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 text-sm text-[#6B6862] leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] hover:text-[#8F5E3F] transition-colors"
            >
              View All {FAQ_ITEMS.length} FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={quoteService}
        services={serviceTitles}
      />
    </SiteShell>
  );
}
