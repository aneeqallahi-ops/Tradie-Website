type Variant = "light" | "dark" | "navy";
type Size = "sm" | "md" | "lg" | "xl";

interface Props {
  variant?: Variant;
  size?: Size;
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
  testId?: string;
}

const sizeMap: Record<Size, { mark: number; wordmark: string; tagline: string; gap: string }> = {
  sm: { mark: 26, wordmark: "text-base", tagline: "text-[9px]", gap: "gap-2" },
  md: { mark: 34, wordmark: "text-lg", tagline: "text-[10px]", gap: "gap-2.5" },
  lg: { mark: 44, wordmark: "text-2xl", tagline: "text-xs", gap: "gap-3" },
  xl: { mark: 56, wordmark: "text-3xl", tagline: "text-sm", gap: "gap-3.5" },
};

export default function TradieLogo({
  variant = "dark",
  size = "md",
  showWordmark = true,
  showTagline = false,
  className = "",
  testId,
}: Props) {
  const s = sizeMap[size];
  const wordmarkColor = variant === "light" ? "text-white" : "text-[#001232]";
  const taglineColor = variant === "light" ? "text-white/55" : "text-[#001232]/55";

  const bgFill = variant === "navy" ? "#001232" : variant === "light" ? "#001232" : "#001232";
  const crossbarFill = "#CDAB30";
  const stemFill = variant === "light" ? "#F2EDE8" : "#FFFFFF";
  const bubbleFill = "#001232";
  const bubbleHighlight = "#CDAB30";

  return (
    <span className={`inline-flex items-center ${s.gap} ${className}`} data-testid={testId}>
      <svg
        width={s.mark}
        height={s.mark}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="flex-shrink-0"
      >
        <rect width="40" height="40" rx="11" fill={bgFill} />
        <rect x="2" y="2" width="36" height="36" rx="9.5" stroke={crossbarFill} strokeOpacity="0.18" />
        <rect x="6" y="10" width="28" height="6.5" rx="2" fill={crossbarFill} />
        <rect x="6" y="10" width="28" height="2.2" rx="1.1" fill="#FFFFFF" fillOpacity="0.22" />
        <circle cx="20" cy="13.25" r="1.6" fill={bubbleFill} />
        <circle cx="20.6" cy="12.75" r="0.55" fill={bubbleHighlight} fillOpacity="0.85" />
        <rect x="17" y="16.5" width="6" height="16.5" rx="1.6" fill={stemFill} />
        <rect x="17" y="16.5" width="6" height="2" rx="1" fill="#000000" fillOpacity="0.14" />
        <circle cx="20" cy="29.5" r="1.6" fill={crossbarFill} />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-display font-semibold tracking-[-0.01em] ${s.wordmark} ${wordmarkColor} flex items-baseline`}>
            Tradie
            <span className="ml-0.5 w-1 h-1 rounded-full bg-[#CDAB30] self-end mb-[0.2em]" />
          </span>
          {showTagline && (
            <span className={`mt-1 ${s.tagline} ${taglineColor} tracking-wide whitespace-nowrap`}>by GBS Accountants</span>
          )}
        </span>
      )}
    </span>
  );
}
