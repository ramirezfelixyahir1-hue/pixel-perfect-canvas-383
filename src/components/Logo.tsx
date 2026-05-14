interface LogoProps {
  size?: number;
  className?: string;
  withCore?: boolean;
}

export function Logo({ size = 48, className = "", withCore = true }: LogoProps) {
  // 8-pointed compass star — 4 long primary points + 4 shorter secondary points
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-label="Inferno Iron"
    >
      {/* secondary diagonal points */}
      <g fill="currentColor" opacity="0.85">
        <polygon points="50,50 35,15 50,28 65,15" />
        <polygon points="50,50 85,35 72,50 85,65" />
        <polygon points="50,50 65,85 50,72 35,85" />
        <polygon points="50,50 15,65 28,50 15,35" />
      </g>
      {/* primary cardinal points */}
      <g fill="currentColor">
        <polygon points="50,50 47,4 50,18 53,4" />
        <polygon points="50,50 96,47 82,50 96,53" />
        <polygon points="50,50 53,96 50,82 47,96" />
        <polygon points="50,50 4,53 18,50 4,47" />
      </g>
      {/* core */}
      <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="0.8" />
      {withCore && <circle cx="50" cy="50" r="2.2" fill="var(--ember)" />}
    </svg>
  );
}
