import logoStar from "@/assets/logo-estrella.png";

interface LogoProps {
  size?: number;
  className?: string;
  withCore?: boolean;
}

export function Logo({ size = 48, className = "" }: LogoProps) {
  return (
    <img
      src={logoStar}
      alt="Inferno Iron"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size }}
    />
  );
}
