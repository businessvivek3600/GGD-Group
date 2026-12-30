"use client";

import { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  alt: string;
}

export function BeforeAfterSlider({
  beforeUrl,
  afterUrl,
  alt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.round(Math.min(96, Math.max(4, pct))));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label={`Before and after comparison for ${alt}`}
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={position}
      onKeyDown={handleKeyDown}
      onMouseMove={(e) => {
        if (e.buttons === 1) updatePosition(e.clientX);
      }}
      onClick={(e) => updatePosition(e.clientX)}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePosition(e.touches[0].clientX);
      }}
      className="relative w-full aspect-[16/10] overflow-hidden select-none cursor-ew-resize bg-[#141517] border border-[#E6E0D3] focus-visible:outline-2 focus-visible:outline-[#C59D3F]"
    >
      {/* After Image (base) */}
      <img
        src={afterUrl}
        alt={`${alt} — After`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Before Image (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeUrl}
          alt={`${alt} — Before`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Labels */}
      <span className="absolute top-3 left-3 bg-[#141517]/85 text-white text-[10px] tracking-[0.2em] uppercase px-3 py-1 backdrop-blur-sm">
        Before
      </span>
      <span className="absolute top-3 right-3 bg-[#C59D3F] text-[#141517] font-semibold text-[10px] tracking-[0.2em] uppercase px-3 py-1">
        After
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#C59D3F] shadow-[0_0_12px_rgba(0,0,0,0.6)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#141517] border-2 border-[#C59D3F] text-[#C59D3F] flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
}
