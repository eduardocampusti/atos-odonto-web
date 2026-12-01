import Image from "next/image";
import { Building2, Camera } from "lucide-react";
import type { ClinicUnit } from "@/data/units";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";

const CARD_BACKDROPS: Record<ClinicUnit["visualVariant"], string> = {
  "architectural-north":
    "radial-gradient(circle at 75% 24%, rgba(0, 127, 224, 0.42), transparent 56%), linear-gradient(155deg, #0D2D5C 0%, #071E40 52%, #041229 100%)",
  "architectural-center":
    "radial-gradient(circle at 28% 22%, rgba(0, 127, 224, 0.36), transparent 58%), linear-gradient(155deg, #103466 0%, #061C3B 54%, #041126 100%)",
  "architectural-south":
    "radial-gradient(circle at 65% 18%, rgba(0, 127, 224, 0.38), transparent 55%), linear-gradient(155deg, #0B2852 0%, #061A38 56%, #031024 100%)",
};

interface UnitFacadeVisualProps {
  unit: ClinicUnit;
  sizes?: string;
  priority?: boolean;
  showCenterCaption?: boolean;
}

/**
 * Componente reutilizável da mídia de fachada das unidades.
 * - Quando `unit.facade.authorizedForDemo` e `unit.facade.src` estiverem ativos:
 *   exibe fotografia WebP otimizada via next/image com enquadramento individualizado
 *   (object-cover + objectPosition), zoom suave no hover, overlay azul-marinho inferior
 *   delicado e remoção completa dos avisos de "fachada em validação" / "foto pendente".
 * - Mantém identificação interna (`data-facade-usage`) como provisória para demonstração comercial.
 * - Enquanto `pending-confirmation`, preserva o placeholder arquitetônico institucional
 *   sem associar fotografias por suposição.
 */
export function UnitFacadeVisual({
  unit,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 420px",
  priority = false,
  showCenterCaption = true,
}: UnitFacadeVisualProps) {
  const { facade } = unit;
  const hasVisibleImage = facade.authorizedForDemo && Boolean(facade.src);

  return (
    <>
      {hasVisibleImage && facade.src ? (
        <div
          data-facade-usage={
            facade.provisionalCommercialDemo
              ? "provisional-commercial-demo"
              : "confirmed-production"
          }
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <Image
            src={facade.src}
            alt={facade.alt}
            fill
            loading={priority ? "eager" : "lazy"}
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover/media:scale-[1.05]"
            style={{ objectPosition: facade.objectPosition }}
          />
          {/* Subtle lower navy gradient preserving full clarity of facade signage */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,26,56,0.0) 0%, rgba(6,26,56,0.0) 62%, rgba(4,17,38,0.82) 86%, rgba(4,17,38,0.95) 100%)",
            }}
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          data-facade-usage="pending-association"
          className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover/media:scale-[1.05]"
          style={{ background: CARD_BACKDROPS[unit.visualVariant] }}
        >
          <div className="bg-architectural-grid absolute inset-0 opacity-75" />
          <div className="absolute inset-x-4 top-11 bottom-14 rounded-xl border border-white/[0.08]" />
          <div className="absolute left-1/2 top-5 h-[138px] w-[138px] -translate-x-1/2">
            <AtosSymbolWatermark opacityClassName="opacity-[0.22]" />
          </div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,26,56,0.14) 0%, rgba(6,26,56,0.1) 46%, rgba(4,17,38,0.92) 100%)",
            }}
          />
        </div>
      )}

      {/* Top Row: Clean Spacer When Image Is Active; Honest Badge Only for Pending Placeholders */}
      {hasVisibleImage ? (
        <div aria-hidden="true" className="relative z-10 h-2" />
      ) : (
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-deep/70 px-2.5 py-1 text-[10px] font-medium tracking-wider text-white/85 uppercase backdrop-blur-md">
            <Camera className="h-3 w-3 text-brand-blue-light" />
            <span>{facade.placeholderBadge}</span>
          </span>

          <span
            aria-hidden="true"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white/75 backdrop-blur-sm"
          >
            <Building2 className="h-3.5 w-3.5" />
          </span>
        </div>
      )}

      {/* Center Placeholder Caption Only When Image Is Not Yet Assigned */}
      {!hasVisibleImage && showCenterCaption && (
        <div className="relative z-10 my-auto py-2 text-center">
          <p className="text-[11px] font-medium tracking-wide text-white/60">
            {facade.placeholderCaption}
          </p>
        </div>
      )}
    </>
  );
}
