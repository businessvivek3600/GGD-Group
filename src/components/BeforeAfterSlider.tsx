"use client";

import { useState, useRef, useCallback } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title?: string;
  description?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Construction Stage",
  afterLabel = "Completed Facade",
  title,
  description,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="slider"
        aria-label="Compare construction stage and completed brickwork"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
          if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
        }}
        className="relative w-full aspect-[16/9] max-h-[600px] overflow-hidden select-none cursor-ew-resize bg-[#141517] touch-none rounded-2xl border border-[#D4CFC5]"
      >
        {/* After (Base layer) */}
        <img
          src={afterImage}
          alt={afterLabel}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-[#141517]/80 backdrop-blur-md text-white text-[10px] font-semibold uppercase tracking-[0.2em] px-3.5 py-1.5 border border-white/15">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-[#D89A3C] text-[#141517] text-[10px] font-bold uppercase tracking-[0.2em] px-3.5 py-1.5">
          {afterLabel}
        </span>

        {/* Divider line & handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#E5AC4E] shadow-[0_0_20px_rgba(216,154,60,0.65)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#141517] border-2 border-[#E5AC4E] text-[#E5AC4E] flex items-center justify-center shadow-2xl">
            <MoveHorizontal className="w-5 h-5" />
          </div>
        </div>
      </div>
      {(title || description) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6B6862]">
          <span className="font-medium text-[#141517]">{title}</span>
          <span>{description}</span>
        </div>
      )}
    </div>
  );
}
