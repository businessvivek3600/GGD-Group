"use client";

import { useState, useEffect } from "react";
import { Play, X, MapPin, Film } from "lucide-react";

const SITE_VIDEOS = [
  {
    id: "vid-1",
    src: "/videos/ggd-site-work-1.mp4",
    title: "Site Progress · 01",
    location: "South East Queensland",
    tag: "On-Site",
  },
  {
    id: "vid-2",
    src: "/videos/ggd-site-work-2.mp4",
    title: "Brickwork Stage · 02",
    location: "South East Queensland",
    tag: "Masonry",
  },
  {
    id: "vid-3",
    src: "/videos/ggd-site-work-3.mp4",
    title: "Residential Build · 03",
    location: "Park Ridge Region, QLD",
    tag: "Live Site",
  },
  {
    id: "vid-4",
    src: "/videos/ggd-site-work-4.mp4",
    title: "Walkthrough · 04",
    location: "South East Queensland",
    tag: "Walkthrough",
  },
  {
    id: "vid-5",
    src: "/videos/ggd-site-work-5.mp4",
    title: "Bricklaying Detail · 05",
    location: "Queensland, Australia",
    tag: "Craft",
  },
  {
    id: "vid-6",
    src: "/videos/ggd-site-work-6.mp4",
    title: "Completed Stage · 06",
    location: "Queensland, Australia",
    tag: "Update",
  },
];

export function SiteVideosSection() {
  const [activeVideo, setActiveVideo] = useState<(typeof SITE_VIDEOS)[number] | null>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideo]);

  return (
    <section
      id="site-videos"
      className="py-20 lg:py-28 bg-[#141517] text-white border-t border-white/10 scroll-mt-20"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-3">
              <Film className="w-3.5 h-3.5 text-[#D89A3C]" />
              <span className="text-[10.5px] uppercase tracking-[0.24em] text-[#D89A3C] font-semibold">
                Real On-Site Footage
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-[-0.025em] text-white">
              Brickwork in <span className="font-editorial italic font-normal text-[#E5AC4E]">Motion.</span>
            </h2>
            <p className="mt-3 text-sm text-white/60 max-w-xl leading-relaxed">
              Genuine site footage captured directly from active builds. Select any clip to watch in fullscreen.
            </p>
          </div>
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/45 shrink-0">
            0{SITE_VIDEOS.length} Clips
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SITE_VIDEOS.map((vid, idx) => (
            <button
              key={vid.id}
              type="button"
              onClick={() => setActiveVideo(vid)}
              className="group text-left bg-[#1C1E21] border border-white/10 hover:border-[#D89A3C]/70 rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-[#0E0F11] overflow-hidden">
                <video
                  src={`${vid.src}#t=0.5`}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141517]/85 via-[#141517]/25 to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-[#141517]/75 backdrop-blur-md border border-white/15 text-[#E5AC4E] text-[9.5px] font-semibold uppercase tracking-[0.18em] px-3 py-1">
                  {vid.tag}
                </span>
                <span className="absolute top-3.5 right-3.5 text-[11px] font-medium text-white/70">
                  0{idx + 1}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#D89A3C]/95 group-hover:bg-[#E5AC4E] text-[#141517] flex items-center justify-center shadow-[0_12px_32px_rgba(216,154,60,0.35)] transition-all duration-300 group-hover:scale-110">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </div>
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-medium text-white group-hover:text-[#E5AC4E] transition-colors">
                    {vid.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/55">
                    <MapPin className="w-3 h-3 text-[#D89A3C]" />
                    {vid.location}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Player */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
          className="fixed inset-0 z-50 bg-[#0D0E10]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#141517] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D89A3C]">
                  {activeVideo.tag}
                </p>
                <h3 className="font-display text-lg font-medium text-white">
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D89A3C] hover:text-[#141517] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black aspect-video w-full">
              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
