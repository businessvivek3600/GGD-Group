"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Pause, Play, ChevronDown } from "lucide-react";

interface HeroScene {
  id: string;
  num: string;
  eyebrow: string;
  headline: string;
  accentWord?: string;
  caption: string;
  image: string;
  motionFrom: { scale: number; x: string; y: string };
  motionTo: { scale: number; x: string; y: string };
  scrim: string;
  showBrickAssembly?: boolean;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: "scene-1",
    num: "01",
    eyebrow: "01 · Every great structure starts somewhere",
    headline: "Every Great Structure Begins with a",
    accentWord: "Brick.",
    caption:
      "Honest clay, balanced mortar and disciplined craftsmanship—laid with architectural precision in Queensland.",
    image: "/images/ggd-bricklayer-craft.jpg",
    motionFrom: { scale: 1.06, x: "-1.5%", y: "0%" },
    motionTo: { scale: 1.16, x: "1.5%", y: "-1.5%" },
    scrim:
      "linear-gradient(110deg, rgba(20,21,23,0.88) 0%, rgba(20,21,23,0.42) 55%, rgba(38,47,56,0.58) 100%)",
  },
  {
    id: "scene-2",
    num: "02",
    eyebrow: "02 · Precision in every detail",
    headline: "Precision in Every",
    accentWord: "Layer.",
    caption:
      "Every course aligned to string line, level and plumb—from first mortar bed to cleanly tooled joint.",
    image: "/images/ggd-residence-dusk.jpg",
    motionFrom: { scale: 1.14, x: "2%", y: "-1%" },
    motionTo: { scale: 1.04, x: "-1%", y: "1%" },
    scrim:
      "linear-gradient(105deg, rgba(20,21,23,0.84) 0%, rgba(20,21,23,0.34) 56%, rgba(20,21,23,0.52) 100%)",
    showBrickAssembly: true,
  },
  {
    id: "scene-3",
    num: "03",
    eyebrow: "03 · Built brick by brick",
    headline: "Built Brick by",
    accentWord: "Brick.",
    caption:
      "Walls rising cleanly from slab level into structural elevations designed to endure decades of Australian sun and rain.",
    image: "/images/ggd-bricklayer-craft.jpg",
    motionFrom: { scale: 1.05, x: "0%", y: "2%" },
    motionTo: { scale: 1.15, x: "-1.5%", y: "-2%" },
    scrim:
      "linear-gradient(105deg, rgba(20,21,23,0.86) 0%, rgba(20,21,23,0.42) 55%, rgba(38,47,56,0.62) 100%)",
    showBrickAssembly: true,
  },
  {
    id: "scene-4",
    num: "04",
    eyebrow: "04 · Crafted to last",
    headline: "Crafted to",
    accentWord: "Last.",
    caption:
      "Professional bricklaying and masonry solutions, delivering quality craftsmanship for residential and commercial projects.",
    image: "/images/ggd-residence-dusk.jpg",
    motionFrom: { scale: 1.02, x: "-1%", y: "0%" },
    motionTo: { scale: 1.1, x: "1%", y: "-1%" },
    scrim:
      "linear-gradient(110deg, rgba(20,21,23,0.80) 0%, rgba(20,21,23,0.28) 58%, rgba(20,21,23,0.48) 100%)",
  },
];

const SCENE_DURATION_MS = 6500;

interface CinematicHeroProps {
  onOpenQuote?: () => void;
}

/** Razor-sharp vector brick-bond elevation assembling course by course */
function ArchitecturalBrickOverlay() {
  const rows = 5;
  const cols = 6;
  return (
    <div className="pointer-events-none hidden lg:block absolute right-[6%] top-1/2 -translate-y-1/2 w-[320px] xl:w-[370px] z-10">
      <div className="rounded-2xl bg-[#141517]/58 backdrop-blur-xl border border-white/15 p-5 shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
        <div className="flex items-center justify-between mb-3.5 text-[9.5px] uppercase tracking-[0.22em]">
          <span className="text-[#E5AC4E] font-semibold">Running Bond Elevation</span>
          <span className="text-white/50">1:10 Detail</span>
        </div>
        <div className="space-y-1.5">
          {Array.from({ length: rows }).map((_, rIdx) => {
            const rowFromBottom = rows - 1 - rIdx;
            const offset = rIdx % 2 === 1;
            return (
              <div
                key={rIdx}
                className={`flex gap-1.5 ${offset ? "pl-5" : "pr-5"}`}
              >
                {Array.from({ length: cols }).map((__, cIdx) => {
                  const delay = rowFromBottom * 0.14 + cIdx * 0.04;
                  const warm = (rIdx + cIdx) % 3 === 0;
                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      initial={{ opacity: 0, y: -14, scaleY: 0.7 }}
                      animate={{ opacity: 1, y: 0, scaleY: 1 }}
                      transition={{
                        delay,
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`h-5 flex-1 rounded-[2px] border ${
                        warm
                          ? "bg-[#D89A3C]/78 border-[#E5AC4E]/45"
                          : "bg-white/18 border-white/20"
                      }`}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
        <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/55">
          <span>Plumb &amp; String-Line Aligned</span>
          <span className="text-[#E5AC4E]">10mm Joint</span>
        </div>
      </div>
    </div>
  );
}

export function CinematicHero({ onOpenQuote }: CinematicHeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = HERO_SCENES[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full bg-[#141517] text-white overflow-hidden flex flex-col justify-between"
      aria-label="GGD Group Cinematic Bricklaying Hero"
    >
      {/* Ultra-Sharp High-Resolution Ken Burns Parallax Stage */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-[4%] -bottom-[8%] z-0"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={current.id}
            src={current.image}
            alt={current.headline}
            initial={{
              opacity: 0,
              scale: current.motionFrom.scale,
              x: current.motionFrom.x,
              y: current.motionFrom.y,
            }}
            animate={{
              opacity: 1,
              scale: playing ? current.motionTo.scale : current.motionFrom.scale,
              x: playing ? current.motionTo.x : current.motionFrom.x,
              y: playing ? current.motionTo.y : current.motionFrom.y,
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: "linear" },
              x: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: "linear" },
              y: { duration: SCENE_DURATION_MS / 1000 + 1.2, ease: "linear" },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center brightness-[0.98] contrast-[1.06] saturate-[1.08]"
          />
        </AnimatePresence>

        {/* Atmospheric Video-Matched Gradient Scrim */}
        <div
          className="absolute inset-0 transition-all duration-700"
          style={{ background: current.scrim }}
        />

        {/* Crisp bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#141517] via-[#141517]/55 to-transparent" />

        {/* Subtle warm-amber floating particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-50">
          {[
            { left: "14%", top: "28%", size: 3, delay: "0s" },
            { left: "34%", top: "62%", size: 2.5, delay: "1.4s" },
            { left: "58%", top: "22%", size: 3.5, delay: "0.8s" },
            { left: "72%", top: "54%", size: 2, delay: "2.1s" },
            { left: "86%", top: "36%", size: 3, delay: "1.1s" },
            { left: "44%", top: "78%", size: 2, delay: "2.6s" },
          ].map((p, idx) => (
            <span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDelay: p.delay,
              }}
              className="absolute rounded-full bg-[#E5AC4E]/80 shadow-[0_0_12px_rgba(229,172,78,0.85)] animate-float-slow"
            />
          ))}
        </div>
      </motion.div>

      {/* Razor-sharp animated running-bond brick assembly card on Scenes 02 & 03 */}
      <AnimatePresence>
        {current.showBrickAssembly && (
          <motion.div
            key={`assembly-${current.id}`}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="contents"
          >
            <ArchitecturalBrickOverlay />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top spacer for floating pill header */}
      <div className="h-24 sm:h-28 relative z-10" />

      {/* Center Editorial Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 my-auto py-8"
      >
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="h-[1px] w-8 bg-[#D89A3C]" />
                <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#E5AC4E]">
                  {current.eyebrow}
                </span>
              </div>

              <h1 className="font-display font-medium tracking-[-0.035em] leading-[0.98] text-white text-[clamp(2.65rem,6.6vw,5.75rem)]">
                {current.headline}{" "}
                <span className="font-editorial italic font-normal text-[#E5AC4E]">
                  {current.accentWord}
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed font-light">
                {current.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            {onOpenQuote ? (
              <button
                type="button"
                onClick={onOpenQuote}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] shadow-[0_14px_34px_rgba(216,154,60,0.28)] transition-all duration-300 cursor-pointer"
              >
                Request a Free Quote
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <Link
                href="/quote"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#D89A3C] hover:bg-[#E5AC4E] text-[#141517] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] shadow-[0_14px_34px_rgba(216,154,60,0.28)] transition-all duration-300"
              >
                Request a Free Quote
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/22 text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Bottom Cinematic Control Bar */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto px-5 sm:px-8 pb-7 sm:pb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="grid grid-cols-4 gap-3 sm:gap-5 w-full sm:max-w-xl">
          {HERO_SCENES.map((scene, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="text-left group cursor-pointer focus:outline-none"
                aria-label={`View scene ${scene.num}: ${scene.headline}`}
              >
                <div className="h-[2px] w-full bg-white/20 overflow-hidden mb-2 rounded-full">
                  {isActive && (
                    <motion.div
                      key={`${scene.id}-${playing}`}
                      initial={{ width: "0%" }}
                      animate={{ width: playing ? "100%" : "60%" }}
                      transition={{
                        duration: playing ? SCENE_DURATION_MS / 1000 : 0.3,
                        ease: "linear",
                      }}
                      className="h-full bg-[#E5AC4E]"
                    />
                  )}
                  {!isActive && idx < activeIndex && (
                    <div className="h-full w-full bg-white/55" />
                  )}
                </div>
                <span
                  className={`block text-[10.5px] font-medium tracking-[0.16em] transition-colors ${
                    isActive
                      ? "text-[#E5AC4E]"
                      : "text-white/50 group-hover:text-white/85"
                  }`}
                >
                  {scene.num}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause hero sequence" : "Play hero sequence"}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/16 px-4 py-2 text-[10.5px] font-medium uppercase tracking-[0.16em] text-white/85 transition-colors cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="w-3 h-3 text-[#E5AC4E]" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-[#E5AC4E]" />
                Play
              </>
            )}
          </button>

          <a
            href="#introduction"
            className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-white/65 hover:text-[#E5AC4E] transition-colors"
          >
            <span className="hidden sm:inline">Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
