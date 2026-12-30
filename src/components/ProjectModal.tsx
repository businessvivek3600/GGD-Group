"use client";

import { useState, useEffect } from "react";
import { X, MapPin, Calendar, Check, ArrowRight, Layers } from "lucide-react";
import { Project } from "@/lib/types";
import { BeforeAfterSlider } from "./BeforeAfterSlider";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestQuote: (serviceName: string) => void;
}

function ProjectModalInner({
  project,
  onClose,
  onRequestQuote,
}: {
  project: Project;
  onClose: () => void;
  onRequestQuote: (serviceName: string) => void;
}) {
  const [activeImage, setActiveImage] = useState<string>(project.imageUrl);
  const [showCompare, setShowCompare] = useState(
    Boolean(project.beforeImageUrl && project.afterImageUrl)
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const hasBeforeAfter = Boolean(project.beforeImageUrl && project.afterImageUrl);
  const galleryImages = Array.from(
    new Set([project.imageUrl, ...(project.gallery || [])].filter(Boolean))
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-[#141517]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FFFFFF] text-[#141517] border border-[#E6E0D3] shadow-2xl my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#141517] text-white border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-6 bg-[#B23A2B]" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#B23A2B]">
              {project.category}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 text-white/70 hover:text-[#B23A2B] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E0D3] pb-5">
            <div>
              <h3
                id="project-modal-title"
                className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#141517]"
              >
                {project.title}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.16em] text-[#5A5F66]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B23A2B]" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#B23A2B]" />
                  {project.year}
                </span>
              </div>
            </div>

            {hasBeforeAfter && (
              <div className="inline-flex border border-[#E6E0D3] bg-white p-1 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setShowCompare(true)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    showCompare
                      ? "bg-[#141517] text-[#B23A2B]"
                      : "text-[#5A5F66] hover:text-[#141517]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> Before &amp; After
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCompare(false)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    !showCompare
                      ? "bg-[#141517] text-[#B23A2B]"
                      : "text-[#5A5F66] hover:text-[#141517]"
                  }`}
                >
                  Gallery
                </button>
              </div>
            )}
          </div>

          {/* Media viewer */}
          {hasBeforeAfter && showCompare ? (
            <div className="space-y-2">
              <BeforeAfterSlider
                beforeImage={project.beforeImageUrl!}
                afterImage={project.afterImageUrl!}
                beforeLabel="Before"
                afterLabel="After"
              />
              <p className="text-xs text-[#5A5F66] text-center">
                Drag, click, or use Left/Right arrow keys to compare Before &amp; After.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="w-full aspect-[16/10] bg-[#141517] overflow-hidden border border-[#E6E0D3]">
                <img
                  src={activeImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {galleryImages.map((img, i) => (
                    <button
                      type="button"
                      key={img}
                      onClick={() => setActiveImage(img)}
                      aria-label={`View gallery image ${i + 1}`}
                      className={`relative w-24 h-16 shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImage === img
                          ? "border-[#B23A2B]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Description & Scope */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
            <div className="lg:col-span-7 space-y-3">
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#5A5F66] font-semibold">
                Project Overview
              </h4>
              <p className="text-[#2C3036] leading-relaxed text-[15px]">
                {project.description || project.summary}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E6E0D3] p-5 space-y-4">
              <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#141517] font-semibold">
                Scope of Works
              </h4>
              <ul className="space-y-2.5">
                {(project.scope || []).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#2C3036]"
                  >
                    <Check className="w-4 h-4 text-[#B23A2B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(project.category);
                }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-[#141517] hover:bg-[#B23A2B] text-white hover:text-[#141517] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer"
              >
                Request Estimate for Similar Project
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectModal({
  project,
  onClose,
  onRequestQuote,
}: ProjectModalProps) {
  if (!project) return null;
  return (
    <ProjectModalInner
      key={project.id}
      project={project}
      onClose={onClose}
      onRequestQuote={onRequestQuote}
    />
  );
}
