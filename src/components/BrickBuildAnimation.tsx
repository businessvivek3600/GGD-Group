"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";

interface BrickSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  order: number;
  stage: number;
}

const BRICK_PALETTE = [
  "#B95131",
  "#C95D3A",
  "#A94629",
  "#D06B47",
  "#9E4126",
  "#C25836",
];

const UPPER_BRICK_PALETTE = [
  "#383C44",
  "#2F333B",
  "#424650",
  "#343840",
  "#4A4E58",
];

const STAGES = [
  { id: 1, label: "Slab" },
  { id: 2, label: "Ground Bricks" },
  { id: 3, label: "Upper Masonry" },
  { id: 4, label: "Glazing" },
  { id: 5, label: "Roofline" },
];

export function BrickBuildAnimation() {
  const [stage, setStage] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);

  // Auto-advance through the 5 construction stages smoothly
  useEffect(() => {
    if (!playing) return;
    const durations: Record<number, number> = {
      1: 1100,
      2: 2600,
      3: 2400,
      4: 1500,
      5: 3400,
    };
    const timer = setTimeout(() => {
      if (stage < 5) {
        setStage((s) => s + 1);
      } else {
        setCycleKey((k) => k + 1);
        setStage(1);
      }
    }, durations[stage] || 2000);

    return () => clearTimeout(timer);
  }, [stage, playing]);

  // Generate staggered running-bond brick coordinates for ground & upper floors
  const { groundBricks, upperBricks } = useMemo(() => {
    const gBricks: BrickSpec[] = [];
    const bw = 28;
    const bh = 11;
    const gap = 2;

    // Ground floor spans x: 86..474, y: 214..322 (9 courses)
    let order = 0;
    for (let row = 0; row < 9; row++) {
      const y = 310 - row * (bh + gap);
      const offset = row % 2 === 1 ? bw / 2 : 0;
      for (let x = 86 - offset; x < 474; x += bw + gap) {
        const clampedX = Math.max(86, x);
        const rightEdge = Math.min(474, x + bw);
        const w = rightEdge - clampedX;
        if (w < 6) continue;

        // Cut out openings: main living window (126..244, rows 1..6), timber entry door (280..326, rows 0..6), side window (364..442, rows 2..6)
        const inLivingWin = row >= 1 && row <= 6 && clampedX + w > 126 && clampedX < 244;
        const inDoor = row >= 0 && row <= 6 && clampedX + w > 280 && clampedX < 326;
        const inSideWin = row >= 2 && row <= 6 && clampedX + w > 364 && clampedX < 442;
        if (inLivingWin || inDoor || inSideWin) continue;

        const fill = BRICK_PALETTE[(row * 7 + Math.round(x)) % BRICK_PALETTE.length];
        gBricks.push({
          id: `g-${row}-${clampedX}`,
          x: clampedX,
          y,
          w,
          h: bh,
          fill,
          order: order++,
          stage: 2,
        });
      }
    }

    // Upper floor spans x: 118..490, y: 110..192 (6 courses)
    const uBricks: BrickSpec[] = [];
    let uOrder = 0;
    for (let row = 0; row < 6; row++) {
      const y = 180 - row * (bh + gap);
      const offset = row % 2 === 1 ? bw / 2 : 0;
      for (let x = 118 - offset; x < 490; x += bw + gap) {
        const clampedX = Math.max(118, x);
        const rightEdge = Math.min(490, x + bw);
        const w = rightEdge - clampedX;
        if (w < 6) continue;

        // Cut out wide panoramic upper window (164..340, rows 1..4) and balcony door (378..452, rows 0..4)
        const inUpperWin = row >= 1 && row <= 4 && clampedX + w > 164 && clampedX < 340;
        const inBalconyDoor = row >= 0 && row <= 4 && clampedX + w > 378 && clampedX < 452;
        if (inUpperWin || inBalconyDoor) continue;

        const fill =
          UPPER_BRICK_PALETTE[(row * 5 + Math.round(x)) % UPPER_BRICK_PALETTE.length];
        uBricks.push({
          id: `u-${row}-${clampedX}`,
          x: clampedX,
          y,
          w,
          h: bh,
          fill,
          order: uOrder++,
          stage: 3,
        });
      }
    }

    return { groundBricks: gBricks, upperBricks: uBricks };
  }, []);

  const handleReplay = () => {
    setCycleKey((k) => k + 1);
    setStage(1);
    setPlaying(true);
  };

  const pct = Math.round((stage / 5) * 100);

  return (
    <div className="relative rounded-2xl bg-[#13161B] border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden">
      {/* Top Architectural Telemetry Bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#0F1115]/90">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#C95D3A] animate-pulse" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6A954]">
            Live Brick-Layer Build Sequence
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause brick animation" : "Play brick animation"}
            className="w-7 h-7 rounded-md bg-white/5 hover:bg-[#C95D3A] border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Replay brick build animation"
            className="w-7 h-7 rounded-md bg-white/5 hover:bg-[#C95D3A] border border-white/10 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive SVG Architectural Build Canvas */}
      <div className="relative aspect-[16/10] w-full bg-[#0D0F12] overflow-hidden">
        {/* Subtle amber construction horizon glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_52%_72%,rgba(201,93,58,0.20),transparent_68%)]"
        />

        <svg
          key={cycleKey}
          viewBox="0 0 580 370"
          className="relative w-full h-full"
          role="img"
          aria-label="Animated course-by-course Australian brick home construction sequence"
        >
          <defs>
            <linearGradient id="glassWarm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5D08A" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#D6A954" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#3B2B1B" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="roofGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1B1E24" />
              <stop offset="100%" stopColor="#2C313A" />
            </linearGradient>
            <linearGradient id="slabGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#525760" />
              <stop offset="100%" stopColor="#2A2E35" />
            </linearGradient>
            <filter id="warmGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle blueprint dimension lines */}
          <g stroke="rgba(214,169,84,0.16)" strokeWidth="1" strokeDasharray="3 4">
            <line x1="60" y1="326" x2="525" y2="326" />
            <line x1="86" y1="74" x2="86" y2="338" />
            <line x1="490" y1="74" x2="490" y2="338" />
            <line x1="60" y1="198" x2="525" y2="198" />
          </g>

          {/* Subtle height ruler label */}
          <text
            x="40"
            y="264"
            fill="rgba(214,169,84,0.5)"
            fontSize="8"
            fontFamily="sans-serif"
            letterSpacing="1.5"
            transform="rotate(-90 40 264)"
          >
            GROUND 3.0M
          </text>
          <text
            x="40"
            y="165"
            fill="rgba(214,169,84,0.5)"
            fontSize="8"
            fontFamily="sans-serif"
            letterSpacing="1.5"
            transform="rotate(-90 40 165)"
          >
            UPPER 2.7M
          </text>

          {/* Ground plane */}
          <rect x="44" y="330" width="492" height="4" rx="2" fill="#272B33" />

          {/* STAGE 1: Engineered Concrete Slab & Footings */}
          <motion.g
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            style={{ originX: "290px" }}
          >
            <rect x="70" y="322" width="424" height="10" rx="2" fill="url(#slabGrad)" />
            <rect x="70" y="322" width="424" height="2" fill="#8E949E" fillOpacity="0.45" />
          </motion.g>

          {/* Ground-floor dark mortar backing (visible once ground bricks start) */}
          {stage >= 2 && (
            <motion.rect
              x="86"
              y="206"
              width="388"
              height="116"
              fill="#1E1C1A"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ duration: 0.4 }}
            />
          )}

          {/* STAGE 2: Individual Ground-Floor Australian Terracotta Bricks */}
          {stage >= 2 &&
            groundBricks.map((b) => (
              <motion.rect
                key={b.id}
                x={b.x}
                y={b.y}
                width={b.w}
                height={b.h}
                rx="1"
                fill={b.fill}
                initial={{ opacity: 0, y: b.y - 26 }}
                animate={{ opacity: 1, y: b.y }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(b.order * 0.022, 1.9),
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}

          {/* STAGE 3: Cantilevered Concrete Mid-Slab + Upper Dark Masonry Bricks */}
          {stage >= 3 && (
            <>
              <motion.g
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              >
                <rect x="98" y="192" width="414" height="14" rx="2" fill="url(#slabGrad)" />
                <rect x="98" y="192" width="414" height="2" fill="#D6A954" fillOpacity="0.45" />
              </motion.g>

              <motion.rect
                x="118"
                y="112"
                width="372"
                height="80"
                fill="#16181D"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.92 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              />

              {upperBricks.map((b) => (
                <motion.rect
                  key={b.id}
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  rx="1"
                  fill={b.fill}
                  initial={{ opacity: 0, y: b.y - 22 }}
                  animate={{ opacity: 1, y: b.y }}
                  transition={{
                    duration: 0.26,
                    delay: 0.25 + Math.min(b.order * 0.024, 1.65),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
            </>
          )}

          {/* STAGE 4: Architectural Glazing, Warm Interior Glow & Timber Entry Door */}
          {stage >= 4 && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7 }}
            >
              {/* Ground Living Window */}
              <rect x="126" y="218" width="118" height="76" fill="url(#glassWarm)" stroke="#141517" strokeWidth="3" />
              <line x1="165" y1="218" x2="165" y2="294" stroke="#141517" strokeWidth="2.5" />
              <line x1="204" y1="218" x2="204" y2="294" stroke="#141517" strokeWidth="2.5" />

              {/* Timber Entry Door */}
              <rect x="280" y="228" width="46" height="94" fill="#6E3B23" stroke="#141517" strokeWidth="3" />
              <rect x="286" y="234" width="34" height="82" fill="#82482C" fillOpacity="0.65" />
              <line x1="316" y1="266" x2="316" y2="288" stroke="#D6A954" strokeWidth="2.5" strokeLinecap="round" />

              {/* Ground Side Window */}
              <rect x="364" y="224" width="78" height="62" fill="url(#glassWarm)" stroke="#141517" strokeWidth="3" />
              <line x1="403" y1="224" x2="403" y2="286" stroke="#141517" strokeWidth="2.5" />

              {/* Upper Panoramic Window */}
              <rect x="164" y="128" width="176" height="52" fill="url(#glassWarm)" stroke="#141517" strokeWidth="3" />
              <line x1="222" y1="128" x2="222" y2="180" stroke="#141517" strokeWidth="2.5" />
              <line x1="281" y1="128" x2="281" y2="180" stroke="#141517" strokeWidth="2.5" />

              {/* Upper Balcony Door + Glass Balustrade */}
              <rect x="378" y="128" width="74" height="64" fill="url(#glassWarm)" stroke="#141517" strokeWidth="3" />
              <rect x="366" y="170" width="132" height="22" fill="rgba(255,255,255,0.08)" stroke="rgba(214,169,84,0.65)" strokeWidth="1.2" />

              {/* Warm Exterior Wall Sconces */}
              <circle cx="268" cy="252" r="3" fill="#FDE6A4" filter="url(#warmGlow)" />
              <circle cx="338" cy="252" r="3" fill="#FDE6A4" filter="url(#warmGlow)" />
            </motion.g>
          )}

          {/* STAGE 5: Cantilevered Architectural Roofline & Landscaping */}
          {stage >= 5 && (
            <motion.g>
              <motion.g
                initial={{ opacity: 0, y: -32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <polygon points="88,112 520,112 512,92 100,92" fill="url(#roofGrad)" />
                <line x1="88" y1="112" x2="520" y2="112" stroke="#D6A954" strokeWidth="2" />
                <line x1="100" y1="92" x2="512" y2="92" stroke="#C95D3A" strokeWidth="1.5" strokeOpacity="0.8" />
              </motion.g>

              {/* Native Australian olive/eucalyptus accents */}
              <motion.g
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
              >
                <rect x="52" y="294" width="3.5" height="36" fill="#4A3A2C" />
                <circle cx="53.5" cy="286" r="16" fill="#2E4032" />
                <circle cx="46" cy="280" r="11" fill="#3C5440" />
                <circle cx="62" cy="281" r="10" fill="#26362A" />

                <rect x="514" y="286" width="3.5" height="44" fill="#4A3A2C" />
                <circle cx="515.5" cy="276" r="18" fill="#2C3E30" />
                <circle cx="507" cy="270" r="11" fill="#3B5240" />
                <circle cx="525" cy="272" r="11" fill="#243328" />
              </motion.g>
            </motion.g>
          )}
        </svg>

        {/* Bottom Progress Overlay Pill */}
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
            Stage 0{stage} ·{" "}
            <span className="text-[#D6A954]">{STAGES[stage - 1]?.label}</span>
          </div>
          <div className="text-[10px] font-semibold tabular-nums text-[#E8C77B]">
            {pct}% Complete
          </div>
        </div>
      </div>

      {/* Interactive Stage Step Selector */}
      <div className="border-t border-white/10 bg-[#101318] px-4 py-3 flex items-center gap-1.5 overflow-x-auto">
        {STAGES.map((st) => {
          const active = stage === st.id;
          const done = stage > st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setPlaying(false);
                setStage(st.id);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-md text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer border ${
                active
                  ? "bg-[#C95D3A] border-[#C95D3A] text-white"
                  : done
                  ? "bg-white/5 border-[#D6A954]/40 text-[#E8C77B]"
                  : "bg-transparent border-white/10 text-white/50 hover:text-white"
              }`}
            >
              0{st.id} {st.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
