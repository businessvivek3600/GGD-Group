export function GgdMonogram({
  className = "w-9 h-9",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light" | "amber";
}) {
  const bg =
    variant === "light"
      ? "#F3F1EC"
      : variant === "amber"
        ? "#D89A3C"
        : "#141517";
  const stroke =
    variant === "light"
      ? "#141517"
      : variant === "amber"
        ? "#141517"
        : "#FFFFFF";
  const brickFill = variant === "amber" ? "#141517" : "#D89A3C";
  const blockFill =
    variant === "light"
      ? "#141517"
      : variant === "amber"
        ? "#F3F1EC"
        : "rgba(255,255,255,0.92)";

  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="10" fill={bg} stroke={stroke} strokeOpacity="0.14" />
      {/* Interlocking geometric GGD brick-bond monogram */}
      {/* Top course */}
      <rect x="8" y="10" width="16" height="6" rx="1" fill={brickFill} />
      <rect x="26" y="10" width="10" height="6" rx="1" fill={blockFill} />
      {/* Middle course — architectural negative space */}
      <rect x="8" y="19" width="8" height="6" rx="1" fill={blockFill} />
      <rect x="18" y="19" width="18" height="6" rx="1" fill={brickFill} />
      {/* Bottom course */}
      <rect x="8" y="28" width="18" height="6" rx="1" fill={brickFill} />
      <rect x="28" y="28" width="8" height="6" rx="1" fill={blockFill} />
    </svg>
  );
}
