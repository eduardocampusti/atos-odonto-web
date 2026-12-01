import Image from "next/image";

interface AtosLogoProps {
  variant?: "dark" | "light";
  className?: string;
  priority?: boolean;
  height?: number;
}

/**
 * Official Atos Odonto logomark preserved intact from the original brand asset.
 * - `dark`: intended for deep navy backgrounds (#061A38), preserving exact mark geometry
 *   with white "ATOS" lettering matching the approved hero direction.
 * - `light`: original unmodified asset for light surfaces.
 */
export function AtosLogo({
  variant = "dark",
  className,
  priority = false,
  height = 44,
}: AtosLogoProps) {
  // Original logo dimensions: 1942 x 809 (~2.4005 aspect ratio)
  const width = Math.round(height * (1942 / 809));
  const src =
    variant === "dark"
      ? "/images/logo-atos-odonto-dark.webp"
      : "/images/logo-atos-odonto.webp";

  const combinedClassName = ["select-none object-contain", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      src={src}
      alt="Atos Odonto — Logomarca Oficial"
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      className={combinedClassName}
    />
  );
}
