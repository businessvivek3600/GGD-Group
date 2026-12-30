"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Phone,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  MapPin,
  ExternalLink,
  Home,
  Info,
  Hammer,
  FolderKanban,
  Images,
  Mail,
  FileText,
} from "lucide-react";
import { SiteContent } from "@/lib/types";
import { GgdMonogram } from "./BrandMark";

interface SiteShellProps {
  content: SiteContent;
  onOpenQuote?: (service?: string) => void;
  /** When true, starts transparent dark-glass over a full-screen dark hero */
  transparentHero?: boolean;
  children: React.ReactNode;
}

const PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", hasMega: true },
  { href: "/projects", label: "Projects" },
  { href: "/service-areas", label: "Areas" },
  { href: "/contact", label: "Contact" },
];

const MEGA_SERVICES = [
  {
    slug: "residential-bricklaying",
    title: "Residential Bricklaying",
    desc: "New homes, facades & domestic masonry",
    image: "/images/ggd-residence-dusk.jpg",
  },
  {
    slug: "commercial-bricklaying",
    title: "Commercial Bricklaying",
    desc: "Developments & business properties",
    image: "/images/ggd-commercial-brick.jpg",
  },
  {
    slug: "brick-veneer-construction",
    title: "Brick Veneer",
    desc: "External veneer & cavity detailing",
    image: "/images/ggd-wall-rising.jpg",
  },
  {
    slug: "blocklaying",
    title: "Blocklaying",
    desc: "Structural CMU concrete blockwork",
    image: "/images/ggd-blockwork.jpg",
  },
  {
    slug: "brick-boundary-walls",
    title: "Boundary Walls & Piers",
    desc: "Front walls, enclosures & pillars",
    image: "/images/ggd-boundary-wall.jpg",
  },
  {
    slug: "brick-repairs-and-restoration",
    title: "Repairs & Repointing",
    desc: "Matched restoration & mortar renewal",
    image: "/images/ggd-bricklayer-craft.jpg",
  },
];

const FOOTER_SERVICES = [
  { label: "Residential Bricklaying", href: "/services/residential-bricklaying" },
  { label: "Commercial Bricklaying", href: "/services/commercial-bricklaying" },
  { label: "Brick Veneer Construction", href: "/services/brick-veneer-construction" },
  { label: "Blocklaying", href: "/services/blocklaying" },
  { label: "Architectural Brickwork", href: "/services/architectural-brickwork" },
  { label: "Brick Boundary Walls", href: "/services/brick-boundary-walls" },
  { label: "Brick Repairs & Restoration", href: "/services/brick-repairs-and-restoration" },
  { label: "Brick Repointing", href: "/services/brick-repointing" },
];

const FOOTER_AREAS = [
  "Park Ridge",
  "Logan",
  "Brisbane",
  "South Brisbane",
  "Browns Plains",
  "Greenbank",
  "Jimboomba",
  "Springfield",
];

export function SiteShell({
  content,
  onOpenQuote,
  transparentHero = false,
  children,
}: SiteShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const useDarkChrome = transparentHero && !scrolled;
  const hasPhone = Boolean(content.phoneDisplay && content.phoneHref);
  const mapsUrl =
    content.googleMapsUrl || "https://maps.app.goo.gl/quAjANc5wnw5mPnM8";

  const handleQuote = () => {
    if (onOpenQuote) {
      onOpenQuote();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F1EC] text-[#141517]">
      {/* Floating Architectural Pill Header (inspired by attached reference video) */}
      <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-[1380px] mx-auto rounded-full px-3 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-4 transition-all duration-300 ${
            useDarkChrome
              ? "glass-nav-dark text-white shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
              : "glass-nav-light text-[#141517] shadow-[0_12px_32px_rgba(20,21,23,0.08)]"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group pl-1">
            <GgdMonogram
              className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-300 group-hover:scale-105"
              variant={useDarkChrome ? "dark" : "light"}
            />
            <div className="leading-none">
              <span
                className={`block font-display text-sm sm:text-[15px] font-bold tracking-[0.06em] uppercase ${
                  useDarkChrome ? "text-white" : "text-[#141517]"
                }`}
              >
                {content.companyName}
              </span>
              <span
                className={`block text-[8.5px] sm:text-[9px] font-medium uppercase tracking-[0.2em] mt-0.5 ${
                  useDarkChrome ? "text-[#E5AC4E]" : "text-[#8F5E3F]"
                }`}
              >
                Bricklaying &amp; Masonry
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 relative"
            ref={megaRef}
          >
            {PRIMARY_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              if (link.hasMega) {
                return (
                  <div key={link.href} className="relative">
                    <button
                      type="button"
                      onClick={() => setMegaOpen((o) => !o)}
                      aria-expanded={megaOpen}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[11.5px] font-medium tracking-[0.06em] transition-colors cursor-pointer ${
                        active || megaOpen
                          ? useDarkChrome
                            ? "text-[#E5AC4E] bg-white/10"
                            : "text-[#141517] bg-[#141517]/8"
                          : useDarkChrome
                            ? "text-white/82 hover:text-white hover:bg-white/8"
                            : "text-[#45433F] hover:text-[#141517] hover:bg-[#141517]/5"
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          megaOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+14px)] w-[660px] rounded-2xl bg-[#141517]/96 backdrop-blur-2xl border border-white/12 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] text-white"
                        >
                          <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                            <span className="text-[10px] uppercase tracking-[0.22em] text-[#D89A3C] font-semibold">
                              Bricklaying &amp; Masonry Services
                            </span>
                            <Link
                              href="/services"
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex items-center gap-1 text-[11px] text-white/75 hover:text-[#E5AC4E] transition-colors"
                            >
                              View All 12 Services <ArrowRight className="w-3 h-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {MEGA_SERVICES.map((srv) => (
                              <Link
                                key={srv.slug}
                                href={`/services/${srv.slug}`}
                                onClick={() => setMegaOpen(false)}
                                className="group flex items-center gap-3 p-2 rounded-xl hover:bg-white/6 transition-colors"
                              >
                                <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-[#1C1E21]">
                                  <img
                                    src={srv.image}
                                    alt={srv.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-[12.5px] font-medium text-white group-hover:text-[#E5AC4E] transition-colors truncate">
                                    {srv.title}
                                  </p>
                                  <p className="text-[10.5px] text-white/55 truncate">
                                    {srv.desc}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-full text-[11.5px] font-medium tracking-[0.06em] transition-colors ${
                    active
                      ? useDarkChrome
                        ? "text-[#E5AC4E] bg-white/10"
                        : "text-[#141517] bg-[#141517]/8 font-semibold"
                      : useDarkChrome
                        ? "text-white/82 hover:text-white hover:bg-white/8"
                        : "text-[#45433F] hover:text-[#141517] hover:bg-[#141517]/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0 pr-0.5">
            {hasPhone && (
              <a
                href={`tel:${content.phoneHref}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-medium tracking-[0.04em] transition-colors ${
                  useDarkChrome
                    ? "text-white/85 hover:text-white"
                    : "text-[#141517] hover:text-[#8F5E3F]"
                }`}
              >
                <Phone className="w-3.5 h-3.5 text-[#D89A3C]" />
                <span>{content.phoneDisplay}</span>
              </a>
            )}
            {onOpenQuote ? (
              <button
                type="button"
                onClick={handleQuote}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.04em] transition-all duration-200 cursor-pointer ${
                  useDarkChrome
                    ? "bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517]"
                    : "bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517]"
                }`}
              >
                Get a Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <Link
                href="/quote"
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[11.5px] font-semibold tracking-[0.04em] transition-all duration-200 ${
                  useDarkChrome
                    ? "bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517]"
                    : "bg-[#141517] hover:bg-[#D89A3C] text-white hover:text-[#141517]"
                }`}
              >
                Get a Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>

          {/* Mobile Compact Quote Pill (no hamburger menu icon) */}
          <div className="lg:hidden shrink-0 pr-0.5">
            {onOpenQuote ? (
              <button
                type="button"
                onClick={handleQuote}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                  useDarkChrome
                    ? "bg-[#D89A3C] text-[#141517]"
                    : "bg-[#141517] text-white"
                }`}
              >
                Quote
                <ArrowRight className="w-3 h-3" />
              </button>
            ) : (
              <Link
                href="/quote"
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors ${
                  useDarkChrome
                    ? "bg-[#D89A3C] text-[#141517]"
                    : "bg-[#141517] text-white"
                }`}
              >
                Quote
                <ArrowRight className="w-3 h-3" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Floating Side Icon Rail (NO admin option) */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed right-2.5 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-1.5 rounded-full bg-[#141517]/86 backdrop-blur-xl border border-white/15 p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.38)]"
      >
        {[
          { href: "/", label: "Home", icon: Home },
          { href: "/about", label: "About", icon: Info },
          { href: "/services", label: "Services", icon: Hammer },
          { href: "/projects", label: "Projects", icon: FolderKanban },
          { href: "/gallery", label: "Gallery", icon: Images },
          { href: "/contact", label: "Contact", icon: Mail },
        ].map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              title={item.label}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                active
                  ? "bg-[#D89A3C] text-[#141517] shadow-[0_6px_16px_rgba(216,154,60,0.45)]"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={active ? 2.2 : 1.75} />
            </Link>
          );
        })}
        <div className="w-5 h-[1px] bg-white/15 my-0.5" />
        <Link
          href="/quote"
          aria-label="Request a Quote"
          title="Request a Quote"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            pathname.startsWith("/quote")
              ? "bg-[#E5AC4E] text-[#141517]"
              : "bg-white/12 text-[#E5AC4E] hover:bg-[#D89A3C] hover:text-[#141517]"
          }`}
        >
          <FileText className="w-4 h-4" strokeWidth={2} />
        </Link>
      </nav>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-[#141517] text-white flex flex-col justify-between p-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <GgdMonogram className="w-9 h-9" variant="dark" />
                <div>
                  <span className="block font-display text-sm font-bold tracking-[0.08em] uppercase">
                    {content.companyName}
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.2em] text-[#D89A3C]">
                    Park Ridge QLD 4125
                  </span>
                </div>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D89A3C] hover:text-[#141517] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="my-10 flex flex-col gap-1">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Our Services" },
                { href: "/projects", label: "Selected Work" },
                { href: "/process", label: "Our Process" },
                { href: "/gallery", label: "Gallery" },
                { href: "/service-areas", label: "Service Areas" },
                { href: "/faq", label: "FAQs" },
                { href: "/contact", label: "Contact" },
              ].map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 border-b border-white/10 font-display text-2xl font-medium tracking-tight text-white/90 hover:text-[#E5AC4E] transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] font-sans text-white/35">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] py-4 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
              >
                Request a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-white/20 text-white/80 py-3.5 text-xs uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D89A3C]" />
                {content.address}, {content.suburbStatePostcode}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Body */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Luxury Dark Architectural Footer */}
      <footer className="bg-[#141517] text-white border-t border-white/10">
        {/* Top Editorial Statement Band */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-12 border-b border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="text-[10.5px] uppercase tracking-[0.24em] text-[#D89A3C] font-semibold mb-4">
                GGD GROUP PTY LTD · PARK RIDGE QLD
              </p>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium tracking-[-0.03em] leading-[0.98] text-white">
                Built Brick <span className="font-editorial italic font-normal text-[#E5AC4E]">by</span> Brick.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Request a Quote
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#D89A3C] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Link Columns */}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <GgdMonogram className="w-10 h-10 shrink-0" variant="dark" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.04em]">
                  {content.legalName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D89A3C]">
                  Bricklaying &amp; Masonry
                </p>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              Dedicated exclusively to bricklaying, blockwork, brick veneer,
              architectural brickwork, boundary walls, repairs and repointing
              across South East Queensland.
            </p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-white/75 hover:text-[#E5AC4E] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D89A3C]" />
              <span>
                {content.address}, {content.suburbStatePostcode}, {content.country}
              </span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Pages
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link href="/" className="hover:text-[#E5AC4E] transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#E5AC4E] transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#E5AC4E] transition-colors">Our Services</Link></li>
              <li><Link href="/projects" className="hover:text-[#E5AC4E] transition-colors">Projects</Link></li>
              <li><Link href="/process" className="hover:text-[#E5AC4E] transition-colors">Our Process</Link></li>
              <li><Link href="/gallery" className="hover:text-[#E5AC4E] transition-colors">Gallery</Link></li>
              <li><Link href="/faq" className="hover:text-[#E5AC4E] transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-[#E5AC4E] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_SERVICES.map((srv) => (
                <li key={srv.href}>
                  <Link href={srv.href} className="hover:text-[#E5AC4E] transition-colors">
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/45">
              Service Areas
            </h4>
            <div className="flex flex-wrap gap-2">
              {FOOTER_AREAS.map((area) => (
                <Link
                  key={area}
                  href="/service-areas"
                  className="text-xs text-white/70 hover:text-[#141517] hover:bg-[#D89A3C] border border-white/12 px-2.5 py-1 rounded-full transition-colors"
                >
                  {area}
                </Link>
              ))}
            </div>
            <div className="pt-4 space-y-1.5 text-xs text-white/55">
              <p>{content.businessHours}</p>
              {hasPhone && (
                <p>
                  <a href={`tel:${content.phoneHref}`} className="text-white/80 hover:text-[#E5AC4E]">
                    {content.phoneDisplay}
                  </a>
                </p>
              )}
              {content.email && (
                <p>
                  <a href={`mailto:${content.email}`} className="text-white/80 hover:text-[#E5AC4E]">
                    {content.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-white/10">
          <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11.5px] text-white/45">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
              <span>© {new Date().getFullYear()} {content.legalName}. All rights reserved.</span>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
            </div>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#E5AC4E] transition-colors cursor-pointer"
            >
              Back to Top <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
