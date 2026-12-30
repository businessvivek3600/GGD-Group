"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  MessageCircle,
  ArrowUp,
  Home,
  FolderKanban,
  Wrench,
  Info,
  FileSpreadsheet,
} from "lucide-react";
import { SiteContent } from "@/lib/types";

interface SiteShellProps {
  content: SiteContent;
  onOpenQuote: (service?: string) => void;
  children: React.ReactNode;
}

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Phone },
];

const FOOTER_SERVICES = [
  { slug: "residential-construction", label: "Residential Construction" },
  { slug: "commercial-construction", label: "Commercial Construction" },
  { slug: "building-construction", label: "Building Construction" },
  { slug: "renovation-remodeling", label: "Renovation & Remodeling" },
  { slug: "civil-engineering", label: "Civil Engineering" },
  { slug: "general-contracting", label: "General Contracting" },
];

function GgdHexMonogram({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M22 3L39 12.8V31.2L22 41L5 31.2V12.8L22 3Z"
        stroke="#C59D3F"
        strokeWidth="2"
      />
      <path
        d="M22 7.5L35 15V29L22 36.5L9 29V15L22 7.5Z"
        stroke="#C59D3F"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      {/* Stylized architectural GG */}
      <path
        d="M19.5 16.5H14.5C13.7 16.5 13 17.2 13 18V26C13 26.8 13.7 27.5 14.5 27.5H19.5V22.5H16.8"
        stroke="#C59D3F"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M24.5 16.5H29.5C30.3 16.5 31 17.2 31 18V26C31 26.8 30.3 27.5 29.5 27.5H24.5V22.5H27.2"
        stroke="#C59D3F"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path d="M22 13V31" stroke="#C59D3F" strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}

export function SiteShell({ content, onOpenQuote, children }: SiteShellProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const whatsappUrl = `https://wa.me/${content.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello GGD GROUP PTY LTD, I would like to enquire about a construction project."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBF8] text-[#141517]">
      {/* Sticky Luxury Ivory Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FCFBF8]/98 backdrop-blur-md border-[#DDD6C7] shadow-[0_8px_28px_rgba(20,21,23,0.05)]"
            : "bg-[#FCFBF8]/95 backdrop-blur-sm border-[#EAE4D7]"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4 transition-[height] duration-300 ${
            scrolled ? "h-[72px]" : "h-20"
          }`}
        >
          {/* Hexagonal Gold Monogram Brand Mark with Flanked Subtitle */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <GgdHexMonogram className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
            <div className="leading-none">
              <span className="block font-display text-[19px] sm:text-[22px] font-semibold tracking-[0.06em] text-[#141517]">
                {content.companyName}
              </span>
              <span className="flex items-center gap-1.5 mt-1 text-[8px] sm:text-[9px] font-medium uppercase tracking-[0.2em] text-[#6B6F76]">
                <span className="w-2.5 sm:w-3 h-[1px] bg-[#C59D3F]" aria-hidden="true" />
                <span>Building &amp; Construction</span>
                <span className="w-2.5 sm:w-3 h-[1px] bg-[#C59D3F]" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Centered Desktop Navigation with Gold Dot Indicators */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors py-1.5 flex flex-col items-center ${
                    active
                      ? "text-[#141517]"
                      : "text-[#5A5F66] hover:text-[#141517]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`mt-1 w-1 h-1 rounded-full transition-opacity ${
                      active
                        ? "bg-[#C59D3F] opacity-100 scale-125"
                        : "bg-[#C59D3F] opacity-50"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <a
              href={`tel:${content.phoneHref}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#141517] hover:text-[#B48A2C] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#C59D3F]" aria-hidden="true" />
              <span>{content.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2.5 rounded-md bg-[#181A1D] hover:bg-[#C59D3F] text-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-sm transition-colors cursor-pointer"
            >
              <span>Free Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E5D4A1]" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-side-nav"
            className={`lg:hidden w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
              mobileOpen
                ? "bg-[#181A1D] border-[#C59D3F] text-[#DFC276]"
                : "bg-white/90 border-[#E6E0D3] text-[#141517] hover:border-[#C59D3F]"
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Floating Vertical Side Pill Navigation Dock (Always Visible on Mobile & Tablet) */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#141517]/20 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <nav
        id="mobile-side-nav"
        aria-label="Mobile side navigation"
        className="fixed right-2.5 top-1/2 -translate-y-1/2 z-50 lg:hidden"
      >
        <div className="bg-[#FCFBF8]/95 backdrop-blur-md border border-[#E6E0D3] rounded-full p-1.5 shadow-[0_14px_36px_rgba(20,21,23,0.16)] flex flex-col items-center gap-2">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                aria-label={link.label}
                aria-current={active ? "page" : undefined}
                className="group relative flex items-center justify-center"
              >
                {/* Expanded Label Pill (shown when header menu toggle is open) */}
                {mobileOpen && (
                  <span
                    className={`absolute right-[52px] whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm border transition-colors ${
                      active
                        ? "bg-[#181A1D] text-[#DFC276] border-[#C59D3F]/50"
                        : "bg-white/95 text-[#141517] border-[#E6E0D3]"
                    }`}
                  >
                    {link.label}
                  </span>
                )}

                <span
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    active
                      ? "bg-[#C59D3F] text-white shadow-[0_6px_14px_rgba(197,157,63,0.42)]"
                      : "bg-[#F4F1EA] text-[#141517] hover:bg-[#EAE3D5]"
                  }`}
                >
                  <Icon className="w-[16px] h-[16px]" strokeWidth={1.8} />
                </span>
              </Link>
            );
          })}

          {/* Free Quote Shortcut */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenQuote();
            }}
            aria-label="Get a Free Quote"
            className="group relative flex items-center justify-center cursor-pointer"
          >
            {mobileOpen && (
              <span className="absolute right-[50px] whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] shadow-sm border bg-[#C59D3F] text-white border-[#C59D3F]">
                Free Quote
              </span>
            )}
            <span className="relative w-9 h-9 rounded-full bg-[#181A1D] text-[#DFC276] hover:bg-[#C59D3F] hover:text-white flex items-center justify-center shadow-md transition-colors">
              <FileSpreadsheet className="w-[16px] h-[16px]" strokeWidth={1.8} />
            </span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Obsidian Charcoal Architectural Footer */}
      <footer className="bg-[#141517] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <GgdHexMonogram className="w-10 h-10 shrink-0" />
              <div>
                <p className="font-display text-xl tracking-[0.1em] font-semibold">
                  {content.legalName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFC276]">
                  Construction &amp; Building Services
                </p>
              </div>
            </div>
            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              Delivering architectural residential builds, commercial
              construction, structural renovations, civil engineering, and
              general contracting across Park Ridge and South East Queensland.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#DFC276] font-semibold">
              Company
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#DFC276] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="hover:text-[#DFC276] transition-colors text-white/45"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#DFC276] font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-white/70">
              {FOOTER_SERVICES.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    href={`/services#${srv.slug}`}
                    className="hover:text-[#DFC276] transition-colors"
                  >
                    {srv.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#DFC276] font-semibold">
              Head Office
            </h4>
            <div className="text-sm text-white/70 space-y-1.5">
              <p>
                {content.address}, {content.suburbStatePostcode}
              </p>
              <p>{content.country}</p>
              <p className="pt-2">
                <a
                  href={`tel:${content.phoneHref}`}
                  className="hover:text-[#DFC276] transition-colors"
                >
                  {content.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${content.email}`}
                  className="hover:text-[#DFC276] transition-colors break-all"
                >
                  {content.email}
                </a>
              </p>
              <p className="text-xs text-white/45 pt-1 leading-relaxed">
                {content.businessHours}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-5 pb-20 sm:py-5 sm:pr-44 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-white/45">
            <span>
              © {new Date().getFullYear()} {content.legalName}. All Rights Reserved.
            </span>
            <div className="flex items-center gap-5">
              <span>Park Ridge QLD 4125 · Australia</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                aria-label="Back to top"
                className="inline-flex items-center gap-1.5 text-white/65 hover:text-[#DFC276] transition-colors cursor-pointer"
              >
                Top <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Pill WhatsApp Quick Enquiry (matches reference theme) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 group flex items-center gap-2 rounded-full bg-[#181A1D] hover:bg-[#C59D3F] text-white border border-[#C59D3F]/75 px-3.5 py-2.5 sm:px-4 shadow-[0_10px_28px_rgba(20,21,23,0.28)] transition-all duration-300"
      >
        <MessageCircle className="w-4 h-4 text-[#DFC276] group-hover:text-white transition-colors" />
        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em]">
          WhatsApp
        </span>
      </a>
    </div>
  );
}
