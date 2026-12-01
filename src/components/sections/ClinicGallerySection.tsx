"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import {
  CLINIC_GALLERY_ITEMS,
  type GallerySpaceItem,
} from "@/data/gallery";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { Reveal } from "@/components/motion/Reveal";

const TONE_STYLES: Record<GallerySpaceItem["tone"], string> = {
  "navy-deep":
    "radial-gradient(circle at 80% 25%, rgba(0, 127, 224, 0.38), transparent 55%), linear-gradient(145deg, #0D2954 0%, #061A38 62%, #041126 100%)",
  "slate-ice":
    "radial-gradient(circle at 25% 20%, rgba(0, 127, 224, 0.16), transparent 60%), linear-gradient(155deg, #EEF4FA 0%, #DCE6F2 100%)",
  "cobalt-soft":
    "radial-gradient(circle at 70% 25%, rgba(0, 127, 224, 0.3), transparent 55%), linear-gradient(145deg, #103261 0%, #071E40 100%)",
  "steel-light":
    "radial-gradient(circle at 78% 18%, rgba(0, 127, 224, 0.14), transparent 58%), linear-gradient(145deg, #F3F6FA 0%, #E1E9F4 100%)",
  "navy-charcoal":
    "radial-gradient(circle at 30% 75%, rgba(0, 127, 224, 0.34), transparent 58%), linear-gradient(135deg, #0A2348 0%, #04132A 100%)",
};

function isLightTone(tone: GallerySpaceItem["tone"]) {
  return tone === "slate-ice" || tone === "steel-light";
}

export function ClinicGallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const total = CLINIC_GALLERY_ITEMS.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, goNext, goPrev]);

  const activeItem =
    activeIndex !== null ? CLINIC_GALLERY_ITEMS[activeIndex] ?? null : null;

  return (
    <section
      id="estrutura"
      aria-labelledby="estrutura-heading"
      className="relative bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-red uppercase">
                  Estrutura das clínicas
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-16 bg-brand-red/60"
                />
              </div>
              <h2
                id="estrutura-heading"
                className="mt-3 font-serif text-[2.15rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy sm:text-[2.7rem]"
              >
                Ambientes planejados para acolher com tranquilidade
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-muted">
              Galeria editorial com visualização ampliada preparada para receber
              o acervo fotográfico real das clínicas de Ipupiara, Brotas de
              Macaúbas e Morpará.
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Gallery Layout (No repetitive identical cards) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {CLINIC_GALLERY_ITEMS.map((item, idx) => {
            const light = isLightTone(item.tone);
            const gridSpan =
              idx === 0
                ? "md:col-span-7 min-h-[280px] lg:min-h-[340px]"
                : idx === 1
                  ? "md:col-span-5 min-h-[280px] lg:min-h-[340px]"
                  : idx === 2
                    ? "md:col-span-4 min-h-[245px]"
                    : idx === 3
                      ? "md:col-span-4 min-h-[245px]"
                      : "md:col-span-4 min-h-[245px]";

            return (
              <Reveal key={item.id} delay={idx * 0.06} className={gridSpan}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ampliar espaço ${item.title} (${item.aspectSpec})`}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)] ${
                    light
                      ? "border-line text-navy shadow-[var(--shadow-card)]"
                      : "border-navy/15 text-white shadow-[var(--shadow-editorial)]"
                  }`}
                >
                  {/* Visual Architectural Placeholder Layer */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{ background: TONE_STYLES[item.tone] }}
                  >
                    <div
                      className={`absolute inset-0 ${
                        light
                          ? "bg-architectural-grid-dark opacity-70"
                          : "bg-architectural-grid opacity-65"
                      }`}
                    />
                    <AtosSymbolWatermark
                      className="absolute -bottom-10 -right-8 h-48 w-48"
                      opacityClassName={light ? "opacity-[0.07]" : "opacity-[0.14]"}
                    />
                  </div>

                  {/* Top Metadata Row */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                        light
                          ? "border-navy/15 bg-white/80 text-navy"
                          : "border-white/15 bg-navy-deep/55 text-white/85"
                      }`}
                    >
                      <Camera className="h-3 w-3 text-brand-blue" />
                      <span>{item.aspectSpec}</span>
                    </span>

                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                        light
                          ? "border-navy/15 bg-white/85 text-navy group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white"
                          : "border-white/20 bg-white/[0.08] text-white group-hover:border-brand-blue-light group-hover:bg-brand-blue"
                      }`}
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Bottom Editorial Title & Code */}
                  <div className="relative z-10 mt-10">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-serif text-sm font-semibold ${
                          light ? "text-brand-blue" : "text-brand-blue-light"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${
                          light ? "text-slate-muted" : "text-white/65"
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 max-w-md text-xs leading-relaxed sm:text-[13px] ${
                        light ? "text-slate-muted" : "text-white/75"
                      }`}
                    >
                      {item.caption}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setActiveIndex(null)}
              className="fixed inset-0 bg-navy-deep/88 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-navy-deep text-white shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-sm font-semibold text-brand-blue-light">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                  <span className="text-xs text-white/65">
                    {activeItem.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Fechar visualização ampliada"
                  className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Expanded Visual Canvas */}
              <div
                className="relative flex aspect-[16/9] w-full flex-col items-center justify-center p-8 text-center"
                style={{ background: TONE_STYLES[activeItem.tone] }}
              >
                <div
                  className={`absolute inset-0 ${
                    isLightTone(activeItem.tone)
                      ? "bg-architectural-grid-dark opacity-70"
                      : "bg-architectural-grid opacity-65"
                  }`}
                />
                <AtosSymbolWatermark
                  className="absolute h-64 w-64"
                  opacityClassName={
                    isLightTone(activeItem.tone)
                      ? "opacity-[0.09]"
                      : "opacity-[0.18]"
                  }
                />

                <div
                  className={`relative z-10 max-w-md rounded-2xl border px-6 py-5 backdrop-blur-md ${
                    isLightTone(activeItem.tone)
                      ? "border-navy/15 bg-white/85 text-navy"
                      : "border-white/15 bg-navy-deep/70 text-white"
                  }`}
                >
                  <Camera className="mx-auto h-7 w-7 text-brand-blue" />
                  <p className="mt-3 text-xs font-semibold tracking-widest uppercase opacity-75">
                    {activeItem.aspectSpec}
                  </p>
                  <h3
                    id="gallery-lightbox-title"
                    className="mt-1.5 font-serif text-2xl font-semibold"
                  >
                    {activeItem.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed opacity-80">
                    Fotografia real da instalação será publicada após sessão
                    fotográfica oficial das unidades Atos Odonto.
                  </p>
                </div>

                {/* Prev / Next Navigation Buttons */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Espaço anterior"
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-deep/75 text-white backdrop-blur-md transition hover:bg-brand-blue"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Próximo espaço"
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-navy-deep/75 text-white backdrop-blur-md transition hover:bg-brand-blue"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center">
                <p className="text-sm text-white/80">{activeItem.caption}</p>
                <span className="shrink-0 text-[11px] text-white/50">
                  Use ← / → ou Esc para navegar
                </span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
