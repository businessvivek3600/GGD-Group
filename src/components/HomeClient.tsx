"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  Compass,
  Clock,
  HardHat,
  FileCheck2,
  Quote,
  Layers,
  ChevronDown,
} from "lucide-react";
import { Project, Service, SiteContent, Testimonial } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { ServiceIcon } from "./ServiceIcon";
import { ProjectModal } from "./ProjectModal";
import { QuoteModal } from "./QuoteModal";
import { ContactForm } from "./ContactForm";

interface HomeClientProps {
  content: SiteContent;
  services: Service[];
  projects: Project[];
  testimonials: Testimonial[];
}

const CAPABILITY_PILLARS = [
  {
    index: "01",
    title: "End-to-End Delivery",
    subtitle: "Planning, Civil, Build & Handover",
  },
  {
    index: "02",
    title: "Residential & Commercial",
    subtitle: "Custom Homes to Multi-Use Builds",
  },
  {
    index: "03",
    title: "WHS & NCC Rigour",
    subtitle: "Uncompromising Safety & Code Standards",
  },
  {
    index: "04",
    title: "Park Ridge, QLD",
    subtitle: "Serving Greater Brisbane & SEQ",
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Single-Point Accountability",
    description:
      "One dedicated construction partner overseeing design coordination, engineering, trades, and final commissioning.",
    image: "/images/why-accountability.jpg",
    tag: "AU · Project Delivery",
  },
  {
    icon: FileCheck2,
    title: "Transparent Scope & Quoting",
    description:
      "Itemised proposals, clear milestone schedules, and proactive variation management with no hidden surprises.",
    image: "/images/why-quoting.jpg",
    tag: "QLD · Fixed Scope",
  },
  {
    icon: HardHat,
    title: "Strict Site Safety Culture",
    description:
      "Comprehensive Safe Work Method Statements (SWMS), regular site audits, and full Queensland WHS compliance.",
    image: "/images/why-safety.jpg",
    tag: "WHS · SWMS Standards",
  },
  {
    icon: Compass,
    title: "Architectural Precision",
    description:
      "Refined structural execution and crisp detailing across concrete, steel, glazing, and bespoke interior finishes.",
    image: "/images/why-precision.jpg",
    tag: "NCC · Craftsmanship",
  },
  {
    icon: Clock,
    title: "Disciplined Programme Control",
    description:
      "Proactive trade sequencing and material procurement designed to protect timelines and deliver on schedule.",
    image: "/images/why-programme.jpg",
    tag: "SEQ · On-Schedule",
  },
  {
    icon: CheckCircle2,
    title: "Built for Queensland Conditions",
    description:
      "Materials, drainage, and structural envelopes engineered for South East Queensland's climate and soil profiles.",
    image: "/images/why-queensland.jpg",
    tag: "Park Ridge · QLD 4125",
  },
];

const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Consultation & Site Review",
    description:
      "We discuss your objectives, inspect the site, evaluate feasibility, and establish a clear brief aligned with your budget and timeline.",
  },
  {
    step: "02",
    title: "Planning & Transparent Quote",
    description:
      "Architectural documentation, engineering inputs, and council pathways are coordinated alongside an itemised, transparent construction proposal.",
  },
  {
    step: "03",
    title: "Construction & Site Supervision",
    description:
      "Licensed trades execute each structural and finishing stage under dedicated supervision, SWMS safety governance, and milestone reporting.",
  },
  {
    step: "04",
    title: "Quality Inspection & Handover",
    description:
      "Comprehensive QA checks and compliance documentation ensure a seamless handover built to endure Queensland conditions.",
  },
];

const FAQS = [
  {
    q: "Which areas across Queensland do you service?",
    a: "Headquartered at 20 Mexicanus Dr, Park Ridge QLD 4125, GGD GROUP PTY LTD delivers residential, commercial, civil, and renovation projects across Park Ridge, Logan, Brisbane, and wider South East Queensland.",
  },
  {
    q: "How do I request a free quote or estimate?",
    a: "Click 'Get a Free Quote' anywhere on the site, submit the enquiry form on our Contact page, call us directly, or send a WhatsApp message with your site location and project scope.",
  },
  {
    q: "Do you handle both residential and commercial construction?",
    a: "Yes. We deliver custom residential homes, knockdown-rebuilds, structural renovations, and commercial developments, base builds, and fit-outs.",
  },
  {
    q: "Can you coordinate planning, approvals, and engineering?",
    a: "Yes. Through our Architecture & Planning and General Contracting services, we coordinate feasibility reviews, drafting, structural engineering, and council approval pathways.",
  },
  {
    q: "How do you manage quality and safety on site?",
    a: "Every project follows strict Queensland Work Health & Safety (WHS) protocols, Safe Work Method Statements (SWMS), and staged quality assurance inspections aligned with the National Construction Code (NCC).",
  },
];

export function HomeClient({
  content,
  services,
  projects,
  testimonials,
}: HomeClientProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteService, setQuoteService] = useState<string>("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [heroSlide, setHeroSlide] = useState(0);

  const heroSlides = [
    {
      image: content.heroImage,
      eyebrow: content.legalName,
      caption: "Architectural Precision · Built to Endure",
    },
    ...projects.slice(0, 3).map((p) => ({
      image: p.imageUrl,
      eyebrow: p.category,
      caption: `${p.title} · ${p.location}`,
    })),
  ];

  const activeHero = heroSlides[heroSlide] || heroSlides[0];
  const progressPct = ((heroSlide + 1) / heroSlides.length) * 100;

  const openQuote = (service?: string) => {
    setQuoteService(service || services[0]?.title || "Residential Construction");
    setQuoteOpen(true);
  };

  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayProjects =
    featuredProjects.length >= 3 ? featuredProjects : projects.slice(0, 3);

  const serviceTitles = services.map((s) => s.title);
  const whatsappUrl = `https://wa.me/${content.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello GGD GROUP PTY LTD, I would like to discuss a construction project."
  )}`;

  return (
    <SiteShell content={content} onOpenQuote={openQuote}>
      {/* 1. LUXURY IVORY & CHAMPAGNE-GOLD ARCHITECTURAL HERO */}
      <section className="relative hero-drafting-grid border-b border-[#EAE4D7] overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6 relative z-10"
          >
            <div className="mb-5 sm:mb-6">
              <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#5A5F66]">
                {content.heroEyebrow.replace("·", "—")}
              </p>
              <span className="block h-[2px] w-10 bg-[#C59D3F] mt-3" />
            </div>

            <h1 className="font-display text-[36px] sm:text-5xl lg:text-[52px] xl:text-[58px] leading-[1.08] font-semibold tracking-[-0.015em] text-[#141517]">
              <span className="block">{content.heroHeadlineLine1}</span>
              <span className="block">
                {content.heroHeadlineLine2}{" "}
                <span className="text-[#C59D3F]">
                  {content.heroHeadlineAccent}
                </span>
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 text-[14px] sm:text-[15px] text-[#4A4F57] leading-relaxed max-w-lg pr-14 lg:pr-0">
              {content.heroIntro}
            </p>

            <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <button
                type="button"
                onClick={() => openQuote()}
                className="inline-flex items-center justify-center gap-3 rounded-md bg-[#181A1D] hover:bg-[#C59D3F] text-white px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] shadow-sm transition-colors cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4 text-[#DFC276]" />
              </button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md border border-[#C9C1B1] bg-white/80 hover:border-[#181A1D] hover:bg-[#181A1D] text-[#141517] hover:text-white px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 border-t border-[#EAE4D7] flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-6 gap-y-2.5 text-xs text-[#4A4F57]">
              <a
                href={`tel:${content.phoneHref}`}
                className="inline-flex items-center gap-2 hover:text-[#141517] transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#C59D3F] shrink-0" />
                <span>{content.phoneDisplay}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C59D3F] shrink-0" />
                <span>
                  {content.address}, {content.suburbStatePostcode}
                </span>
              </span>
            </div>
          </motion.div>

          {/* Right Framed Architectural Showcase with CAD Rulers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 relative pt-2 pb-4 sm:pt-4 sm:pb-8 sm:pl-6 sm:pr-4"
          >
            {/* Delicate offset gold CAD drafting frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-2 right-0 w-[44%] h-[58%] border-t border-r border-[#C59D3F]/50 pointer-events-none"
            />
            {/* Horizontal CAD ruler ticks (top-left) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-1 left-2 w-24 h-2 cad-ruler-h opacity-70 pointer-events-none"
            />
            {/* Vertical CAD ruler ticks (left side) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-10 left-1 w-2 h-28 cad-ruler-v opacity-70 pointer-events-none"
            />
            {/* Vertical CAD ruler ticks (right lower) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-14 right-0 w-2 h-28 cad-ruler-v opacity-70 pointer-events-none"
            />
            {/* Horizontal CAD ruler ticks (bottom-right) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-4 right-8 w-28 h-2 cad-ruler-h opacity-70 pointer-events-none"
            />

            {/* Main Rounded Architectural Photograph */}
            <div
              onClick={() =>
                setHeroSlide((prev) => (prev + 1) % heroSlides.length)
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setHeroSlide((prev) => (prev + 1) % heroSlides.length);
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setHeroSlide(
                    (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
                  );
                }
              }}
              aria-label="Cycle featured architectural hero images"
              className="relative rounded-xl overflow-hidden bg-[#141517] aspect-[16/10] shadow-[0_24px_60px_rgba(20,21,23,0.12)] border border-[#E6E0D3] cursor-pointer group"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeHero.image}
                  src={activeHero.image}
                  alt={`${activeHero.eyebrow} — ${activeHero.caption}`}
                  fetchPriority="high"
                  initial={{ opacity: 0.45, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.45 }}
                  transition={{ duration: 0.45 }}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Overlapping Floating Obsidian Caption Card */}
            <div className="relative sm:absolute sm:bottom-0 sm:left-0 mt-4 sm:mt-0 z-10 rounded-lg bg-[#1A1C20]/95 backdrop-blur-md border border-[#C59D3F]/45 px-4 sm:px-5 py-3 sm:py-3.5 text-white shadow-[0_18px_40px_rgba(20,21,23,0.28)] w-full sm:w-auto sm:max-w-[300px]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#DFC276]">
                {activeHero.eyebrow}
              </p>
              <p className="text-[13px] font-medium text-white/95 mt-1 leading-snug">
                {activeHero.caption}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Showcase Strip matching reference */}
        <div className="border-t border-[#EAE4D7] bg-[#FCFBF8]/90">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
            <a
              href="#featured-projects"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5A5F66] hover:text-[#141517] transition-colors"
            >
              <span>Featured Projects</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#C59D3F]" />
            </a>

            {/* Slide Indicator & Gold Progress Bar */}
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() =>
                  setHeroSlide((prev) => (prev + 1) % heroSlides.length)
                }
                aria-label="Next hero showcase image"
                className="text-xs font-semibold tracking-[0.14em] tabular-nums cursor-pointer"
              >
                <span className="text-[#B48A2C]">
                  {String(heroSlide + 1).padStart(2, "0")}
                </span>
                <span className="text-[#8A8E94]">
                  {" "}/ {String(heroSlides.length).padStart(2, "0")}
                </span>
              </button>
              <div className="w-24 sm:w-44 h-[2px] bg-[#E6E0D3] overflow-hidden">
                <div
                  className="h-full bg-[#C59D3F] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="hidden sm:block w-28" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROJECTS (3-Column Luxury Editorial Grid) */}
      <section
        id="featured-projects"
        className="py-20 lg:py-24 border-b border-[#EAE4D7] bg-[#FCFBF8] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                  Featured Projects
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#141517]">
                Selected Construction Portfolio
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#141517] hover:text-[#B48A2C] transition-colors"
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {displayProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-white border border-[#E6E0D3] hover:border-[#141517] transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#141517]">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {project.beforeImageUrl && project.afterImageUrl && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#141517]/90 text-[#C59D3F] text-[10px] uppercase tracking-[0.18em] px-2.5 py-1">
                      <Layers className="w-3 h-3" /> Before &amp; After
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] group-hover:text-[#B48A2C] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A7E85] shrink-0">
                      {project.category.split(" ")[0]}
                    </span>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#ECE8E0] flex items-center justify-between text-xs text-[#5A5F66]">
                    <span>{project.location}</span>
                    <ArrowRight className="w-4 h-4 text-[#141517] group-hover:translate-x-1 group-hover:text-[#B48A2C] transition-all" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT / COMPANY INTRODUCTION (Blueprint Watermark Editorial Split) */}
      <section className="relative py-20 lg:py-28 border-b border-[#E6E0D3] bg-[#FCFBF8] blueprint-grid overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[#E6E0D3] bg-[#141517] p-2">
              <img
                src={content.aboutImage}
                alt="GGD GROUP PTY LTD Craftsmanship"
                className="w-full aspect-[16/11] object-cover"
              />
              <div className="absolute -bottom-4 -right-4 hidden sm:block bg-[#141517] text-white px-5 py-3 border-l-4 border-[#C59D3F]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C59D3F]">
                  Park Ridge HQ
                </p>
                <p className="text-xs text-white/85 mt-0.5">
                  20 Mexicanus Dr, QLD 4125
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                About GGD Group
              </span>
              <span className="h-[1px] w-10 bg-[#141517]" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl leading-[1.1] font-medium text-[#141517]">
              {content.aboutHeading}
            </h2>

            <p className="text-[15px] text-[#2C3036] leading-relaxed font-medium">
              {content.aboutLead}
            </p>
            <p className="text-sm text-[#5A5F66] leading-relaxed">
              {content.aboutBody}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 border border-[#141517] bg-white hover:bg-[#141517] text-[#141517] hover:text-white px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors"
              >
                Learn More About GGD Group
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. COMPANY EXPERIENCE & CAPABILITY PILLARS (Authentic, Zero Fake Stats) */}
      <section className="bg-[#EFECE5] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:divide-x lg:divide-[#D2CCC0]">
          {CAPABILITY_PILLARS.map((pillar) => (
            <div key={pillar.index} className="lg:px-6 first:lg:pl-0 last:lg:pr-0 text-center">
              <span className="font-display text-4xl font-medium text-[#141517]">
                {pillar.index}
              </span>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#141517]">
                {pillar.title}
              </p>
              <p className="mt-1 text-xs text-[#5A5F66]">{pillar.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. OUR SERVICES (All 8 Offered Services in Editorial Hairline Grid) */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                  Our Services
                </span>
                <span className="h-[1px] w-10 bg-[#C59D3F]" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#141517]">
                Comprehensive Building Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-semibold text-[#141517] hover:text-[#B48A2C] transition-colors"
            >
              Explore All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, idx) => (
              <div
                key={service.id}
                className="group bg-white border border-[#E6E0D3] hover:border-[#C59D3F] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_14px_34px_rgba(20,21,23,0.07)]"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#141517]">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/55 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 bg-[#141517]/80 backdrop-blur-sm text-[#DFC276] text-[10px] font-semibold tracking-[0.18em] px-2 py-0.5">
                      0{idx + 1}
                    </span>
                    <div className="absolute bottom-3 left-3 w-9 h-9 bg-[#FCFBF8]/95 border border-[#C59D3F]/50 group-hover:bg-[#141517] group-hover:text-[#DFC276] flex items-center justify-center text-[#141517] transition-colors shadow-sm">
                      <ServiceIcon name={service.icon} className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="p-5 pb-0">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141517] group-hover:text-[#B48A2C] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[13px] text-[#5A5F66] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mt-5 py-4 border-t border-[#ECE8E0] flex items-center justify-between">
                  <Link
                    href={`/services#${service.slug}`}
                    className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#141517] group-hover:text-[#B48A2C] transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Dark Charcoal Luxury Architectural Section) */}
      <section className="py-20 lg:py-28 bg-[#141517] text-white blueprint-grid-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1.5px] w-8 bg-[#C59D3F]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#C59D3F] font-medium">
                Why Choose GGD Group
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium leading-[1.08]">
              Built on Structural Integrity, Safety &amp; Trust.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group bg-[#191C21] border border-white/10 hover:border-[#C59D3F]/70 overflow-hidden transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#141517]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#191C21] via-[#191C21]/30 to-transparent" />
                    <span className="absolute top-3 left-3 bg-[#141517]/85 backdrop-blur-sm border border-[#C59D3F]/40 text-[#DFC276] text-[9px] font-semibold uppercase tracking-[0.18em] px-2.5 py-1">
                      {item.tag}
                    </span>
                    <span className="absolute top-3 right-3 font-display text-lg text-white/80">
                      0{idx + 1}
                    </span>
                    <div className="absolute bottom-3 left-5 w-10 h-10 bg-[#141517] border border-[#C59D3F]/60 flex items-center justify-center shadow-lg">
                      <Icon className="w-5 h-5 text-[#DFC276]" strokeWidth={1.6} />
                    </div>
                  </div>
                  <div className="p-6 pt-4 flex-1 flex flex-col">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white group-hover:text-[#DFC276] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/65 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. HOW WE DELIVER — 4-Step Construction Process */}
      <section className="py-20 lg:py-24 bg-[#EFECE5] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                How We Work
              </span>
            </div>
            <h2 className="font-display text-4xl font-medium text-[#141517]">
              A Disciplined Four-Stage Delivery Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_PROCESS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#E6E0D3] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-4xl font-medium text-[#B48A2C]">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#141517]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5A5F66] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <span className="mt-6 block h-[2px] w-8 bg-[#C59D3F]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (Strictly Genuine — No Fake Reviews) */}
      <section className="py-20 lg:py-24 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                  Client Perspectives
                </span>
              </div>
              <h2 className="font-display text-4xl font-medium text-[#141517]">
                Verified Client Testimonials
              </h2>
            </div>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="bg-white border border-[#E6E0D3] p-7 flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-[#C59D3F] mb-4" />
                    <p className="text-[15px] text-[#2C3036] leading-relaxed italic font-serif text-lg">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#ECE8E0]">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#141517]">
                      {t.clientName}
                    </p>
                    <p className="text-xs text-[#5A5F66] mt-0.5">
                      {[t.clientRole, t.projectType].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E6E0D3] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B48A2C] font-semibold">
                  Authentic Feedback Policy
                </p>
                <h3 className="font-display text-3xl text-[#141517]">
                  Direct References Available on Request
                </h3>
                <p className="text-sm text-[#5A5F66] leading-relaxed max-w-2xl">
                  GGD GROUP PTY LTD publishes only verified client testimonials
                  approved by project owners upon handover. If you would like to
                  discuss our recent Queensland builds or request direct project
                  references during your tender or quoting process, our team will
                  be pleased to assist.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  onClick={() => openQuote()}
                  className="inline-flex items-center gap-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  Request Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="py-20 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                Common Enquiries
              </span>
              <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
            </div>
            <h2 className="font-display text-4xl font-medium text-[#141517]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border-t border-[#E6E0D3]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="border-b border-[#E6E0D3]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-[#141517] group-hover:text-[#B48A2C] transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#B48A2C] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm text-[#5A5F66] leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. EDITORIAL CONTACT & LEAD GENERATION BAND (Inspired by Reference Footer Form) */}
      <section className="bg-[#FCFBF8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E0D3]">
          {/* Left Callout */}
          <div className="lg:col-span-4 px-5 sm:px-8 py-16 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl leading-[1.08] font-medium text-[#141517]">
                Let&apos;s build something exceptional.
              </h2>
              <span className="block h-[2px] w-10 bg-[#C59D3F] my-6" />
              <p className="text-sm text-[#5A5F66] leading-relaxed">
                Share your plans, site details, or renovation goals and our Park
                Ridge construction team will respond promptly.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#141517] hover:bg-[#C59D3F] text-white hover:text-[#141517] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Direct Enquiry
              </a>
              <a
                href={`tel:${content.phoneHref}`}
                className="inline-flex items-center justify-center gap-2.5 border border-[#141517] text-[#141517] hover:bg-[#141517] hover:text-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {content.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Center Form */}
          <div className="lg:col-span-5 px-5 sm:px-8 py-16">
            <ContactForm services={serviceTitles} variant="editorial" />
          </div>

          {/* Right Office & Map Preview */}
          <div className="lg:col-span-3 px-5 sm:px-8 py-16 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="w-10 h-10 bg-[#141517] text-[#C59D3F] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6M9 11h6" />
                </svg>
              </div>
              <div>
                <p className="font-display text-xl font-semibold tracking-[0.12em]">
                  {content.legalName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#5A5F66]">
                  Queensland Construction
                </p>
              </div>
              <div className="space-y-2.5 text-xs text-[#4A4F57] pt-2">
                <p className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B48A2C] shrink-0 mt-0.5" />
                  <span>
                    {content.address}
                    <br />
                    {content.suburbStatePostcode}, {content.country}
                  </span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#B48A2C] shrink-0" />
                  <a
                    href={`mailto:${content.email}`}
                    className="hover:text-[#141517]"
                  >
                    {content.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#B48A2C] shrink-0" />
                  <a
                    href={`tel:${content.phoneHref}`}
                    className="hover:text-[#141517]"
                  >
                    {content.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="w-full h-44 border border-[#E6E0D3] overflow-hidden bg-[#EFECE5]">
              <iframe
                title="GGD GROUP PTY LTD Location Map"
                src={content.mapEmbedUrl}
                className="w-full h-full border-0 grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(srv) => openQuote(srv)}
      />
      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        defaultService={quoteService}
        services={serviceTitles}
      />
    </SiteShell>
  );
}
