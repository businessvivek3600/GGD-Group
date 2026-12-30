"use client";

import {
  Home,
  Building2,
  HardHat,
  Hammer,
  Layers,
  Compass,
  Ruler,
  ClipboardCheck,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Home,
  Building2,
  HardHat,
  Hammer,
  Layers,
  Compass,
  Ruler,
  ClipboardCheck,
};

export function ServiceIcon({
  name,
  className = "w-6 h-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] || Building2;
  return <Icon className={className} strokeWidth={1.35} />;
}
