type Variant = "light" | "dark";
type Size = "sm" | "md" | "lg";

interface Props {
  variant?: Variant;
  size?: Size;
  showLabel?: boolean;
  labelText?: string;
  className?: string;
  testId?: string;
}

const sizes: Record<Size, { badge: string; ring: string; text: string; label: string }> = {
  sm: { badge: "w-5 h-5", ring: "w-1.5 h-1.5", text: "text-[7px]", label: "text-[10px]" },
  md: { badge: "w-7 h-7", ring: "w-2 h-2", text: "text-[9px]", label: "text-xs" },
  lg: { badge: "w-10 h-10", ring: "w-2.5 h-2.5", text: "text-[11px]", label: "text-sm" },
};

export default function GBSLockup({
  variant = "dark",
  size = "md",
  showLabel = true,
  labelText = "A GBS Accountants company",
  className = "",
  testId,
}: Props) {
  const s = sizes[size];
  const isLight = variant === "light";
  const badgeBg = isLight ? "bg-white/10 border-white/15" : "bg-[#001232] border-[#001232]";
  const badgeRing = isLight ? "bg-[#CDAB30]" : "bg-[#CDAB30]";
  const monoColor = isLight ? "text-[#CDAB30]" : "text-[#CDAB30]";
  const labelColor = isLight ? "text-white/70" : "text-[#001232]/70";

  return (
    <span className={`inline-flex items-center gap-2 ${className}`} data-testid={testId}>
      <span
        className={`relative ${s.badge} rounded-full border ${badgeBg} flex items-center justify-center overflow-hidden`}
      >
        <span className={`absolute -left-0.5 top-1/2 -translate-y-1/2 ${s.ring} rounded-full ${badgeRing}`} />
        <span className={`font-display font-bold tracking-tight ${s.text} ${monoColor} pl-1`}>GBS</span>
      </span>
      {showLabel && (
        <span className={`font-medium ${s.label} ${labelColor} whitespace-nowrap`}>{labelText}</span>
      )}
    </span>
  );
}
