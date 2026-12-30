"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Award,
  Target,
  Eye,
  Users,
  HardHat,
  Compass,
  ArrowRight,
} from "lucide-react";
import { Service, SiteContent } from "@/lib/types";
import { SiteShell } from "./SiteShell";
import { QuoteModal } from "./QuoteModal";

const TEAM_DIVISIONS = [
  {
    icon: HardHat,
    role: "Construction & Site Management",
    description:
      "Experienced site supervisors and project managers coordinating daily works, WHS compliance, and milestone execution on every Queensland site.",
  },
  {
    icon: Compass,
    role: "Architecture, Planning & Engineering",
    description:
      "Collaborative design-and-construct specialists aligning architectural concepts, structural engineering, and local council approvals.",
  },
  {
    icon: Users,
    role: "Licensed Trades & Contracting Network",
    description:
      "Vetted structural concreters, steel fabricators, carpenters, glaziers, and finishing artisans committed to architectural-grade craftsmanship.",
  },
];

export function AboutClient({
  content,
  services,
}: {
  content: SiteContent;
  services: Service[];
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <SiteShell content={content} onOpenQuote={() => setQuoteOpen(true)}>
      {/* Hero */}
      <section className="bg-[#141517] text-white blueprint-grid-dark border-b border-white/10 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-8 bg-[#C59D3F]" />
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#C59D3F]">
              About {content.legalName}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium max-w-3xl leading-[1.08]">
            {content.aboutHeading}
          </h1>
          <p className="mt-5 text-white/70 max-w-2xl text-[15px] leading-relaxed">
            {content.aboutLead}
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-20 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B48A2C] font-semibold">
              Our Practice
            </span>
            <h2 className="font-display text-4xl font-medium text-[#141517]">
              Full-Spectrum Construction From Park Ridge Across Queensland
            </h2>
            <p className="text-[15px] text-[#3A3F47] leading-relaxed">
              {content.aboutBody}
            </p>
            <p className="text-sm text-[#5A5F66] leading-relaxed">
              Operating from our headquarters at {content.address},{" "}
              {content.suburbStatePostcode}, we bring residential craftsmanship
              and commercial project discipline together under one roof—so
              clients enjoy clear accountability from concept planning through
              practical completion.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="border border-[#E6E0D3] bg-[#141517] p-2">
              <img
                src={content.aboutImage}
                alt="GGD GROUP PTY LTD Architectural Standards"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#EFECE5] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E6E0D3] p-8 space-y-4">
            <div className="w-11 h-11 bg-[#141517] text-[#C59D3F] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-display text-3xl font-medium text-[#141517]">
              Our Mission
            </h3>
            <p className="text-sm text-[#4A4F57] leading-relaxed">
              {content.mission}
            </p>
          </div>

          <div className="bg-white border border-[#E6E0D3] p-8 space-y-4">
            <div className="w-11 h-11 bg-[#141517] text-[#C59D3F] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="font-display text-3xl font-medium text-[#141517]">
              Our Vision
            </h3>
            <p className="text-sm text-[#4A4F57] leading-relaxed">
              {content.vision}
            </p>
          </div>
        </div>
      </section>

      {/* Team & Multidisciplinary Expertise */}
      <section className="py-20 bg-[#FCFBF8] border-b border-[#E6E0D3]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1.5px] w-6 bg-[#C59D3F]" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#5A5F66] font-medium">
                Our Team &amp; Expertise
              </span>
            </div>
            <h2 className="font-display text-4xl font-medium text-[#141517]">
              Disciplined People Behind Every Structure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {TEAM_DIVISIONS.map((div) => {
              const Icon = div.icon;
              return (
                <div
                  key={div.role}
                  className="bg-white border border-[#E6E0D3] p-7 space-y-4"
                >
                  <Icon className="w-6 h-6 text-[#B48A2C]" strokeWidth={1.5} />
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141517]">
                    {div.role}
                  </h3>
                  <p className="text-sm text-[#5A5F66] leading-relaxed">
                    {div.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality & Safety Commitment */}
      <section className="py-20 bg-[#141517] text-white blueprint-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-[#191C21] border border-white/10 p-8 space-y-4">
            <ShieldCheck className="w-7 h-7 text-[#C59D3F]" strokeWidth={1.5} />
            <h3 className="font-display text-3xl font-medium">
              Work Health &amp; Safety Commitment
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {content.safetyCommitment}
            </p>
          </div>
          <div className="bg-[#191C21] border border-white/10 p-8 space-y-4">
            <Award className="w-7 h-7 text-[#C59D3F]" strokeWidth={1.5} />
            <h3 className="font-display text-3xl font-medium">
              Quality Assurance Commitment
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              {content.qualityCommitment}
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-12 text-center">
          <button
            onClick={() => setQuoteOpen(true)}
            className="inline-flex items-center gap-2.5 bg-[#C59D3F] hover:bg-white text-[#141517] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Start a Conversation With Our Team
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      <QuoteModal
        open={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        services={services.map((s) => s.title)}
      />
    </SiteShell>
  );
}
