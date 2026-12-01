import Image from "next/image";

interface AtosSymbolWatermarkProps {
  className?: string;
  opacityClassName?: string;
}

/**
 * Architectural brand mark derived strictly from the official Atos Odonto symbol.
 */
export function AtosSymbolWatermark({
  className,
  opacityClassName = "opacity-[0.14]",
}: AtosSymbolWatermarkProps) {
  const wrapperClass = ["pointer-events-none select-none", className]
    .filter(Boolean)
    .join(" ");

  const imgClass = ["h-full w-full object-contain", opacityClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <div aria-hidden="true" className={wrapperClass}>
      <Image
        src="/images/atos-simbolo-watermark.webp"
        alt=""
        width={680}
        height={680}
        className={imgClass}
      />
    </div>
  );
}
