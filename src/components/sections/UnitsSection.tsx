"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink, MapPin, Navigation } from "lucide-react";
import { CLINIC_UNITS } from "@/data/units";
import { UnitFacadeVisual } from "@/components/units/UnitFacadeVisual";
import { Reveal } from "@/components/motion/Reveal";

export function UnitsSection() {
  return (
    <section
      id="unidades"
      aria-labelledby="unidades-heading"
      className="relative bg-ice py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 xl:grid-cols-12 xl:gap-8">
          {/* Left Editorial Intro Column — Preserved Design System */}
          <Reveal className="xl:col-span-3 xl:pt-2">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-red uppercase">
              Nossas unidades
            </p>
            <h2
              id="unidades-heading"
              className="mt-3 font-serif text-[2.2rem] leading-[1.1] font-semibold tracking-[-0.015em] text-navy sm:text-[2.55rem]"
            >
              Estamos perto de você.
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.68] text-slate-muted">
              Escolha a unidade mais conveniente, consulte o endereço no Google
              Maps, trace sua rota ou conheça a estrutura e a equipe de cada
              clínica.
            </p>
            <div
              aria-hidden="true"
              className="mt-6 h-[2.5px] w-11 rounded-full bg-brand-red"
            />
          </Reveal>

          {/* Three Unit Cards in Mandatory Order: 1. Ipupiara, 2. Brotas de Macaúbas, 3. Morpará */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:col-span-9">
            {CLINIC_UNITS.map((unit, index) => (
              <Reveal key={unit.slug} delay={index * 0.08} y={24} className="h-full">
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-editorial)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]"
                >
                  {/* Top Photographic / Architectural Showcase Link (Independent from Map Actions — Zero Nested Links) */}
                  <Link
                    href={unit.href}
                    aria-label={`Conhecer a clínica Atos Odonto em ${unit.fullName}`}
                    className="group/media relative flex min-h-[208px] w-full flex-col justify-between overflow-hidden bg-navy p-4 xl:min-h-[218px] focus-visible:outline-offset-[-3px]"
                  >
                    <UnitFacadeVisual unit={unit} />

                    {/* City & Unit Identification over Soft Lower Navy Overlay */}
                    <div className="relative z-10 flex items-end justify-between gap-2 pt-2">
                      <div className="flex min-w-0 items-start gap-2">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/[0.1] text-brand-blue-light transition group-hover/media:border-brand-blue group-hover/media:bg-brand-blue group-hover/media:text-white">
                          <MapPin className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[14.5px] leading-snug font-semibold tracking-[-0.015em] text-white whitespace-nowrap xl:text-[15px]">
                            {unit.fullName}
                          </h3>
                          <p className="mt-0.5 text-[10px] font-semibold tracking-[0.13em] text-white/75 uppercase">
                            {unit.unitTypeLabel}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/[0.08] text-white transition-all duration-300 group-hover/media:border-brand-blue-light group-hover/media:bg-brand-blue"
                      >
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/media:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>

                  {/* Lower Editorial Location & Independent Actions Panel */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    {/* Action 1: Clickable Address -> Google Maps Search */}
                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir endereço da unidade ${unit.fullName} no Google Maps: ${unit.address}, CEP ${unit.cep}`}
                      className="group/addr -mx-2 flex items-start gap-2.5 rounded-xl px-2 py-2 text-left transition hover:bg-ice focus-visible:bg-ice"
                    >
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ice text-brand-blue transition group-hover/addr:bg-brand-blue group-hover/addr:text-white">
                        <MapPin className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-[13px] leading-[1.45] font-medium text-navy transition group-hover/addr:text-brand-blue">
                          {unit.address}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-muted">
                          <span className="whitespace-nowrap">
                            CEP: {unit.cep}
                          </span>
                          <span aria-hidden="true" className="text-line">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap text-brand-blue group-hover/addr:underline">
                            <span>Ver no mapa</span>
                            <ExternalLink className="h-3 w-3 shrink-0" />
                          </span>
                        </span>
                      </div>
                    </a>

                    {/* Independent Action Row: Como chegar (Google Maps Directions) + Conhecer clínica */}
                    <div className="mt-auto grid grid-cols-1 gap-2 border-t border-line/80 pt-4 sm:grid-cols-2">
                      <a
                        href={unit.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Traçar rota para a unidade ${unit.fullName} no Google Maps`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-brand-blue/25 bg-brand-blue/[0.07] px-3 py-2 text-xs font-semibold text-navy transition hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                      >
                        <Navigation className="h-3.5 w-3.5 shrink-0" />
                        <span>Como chegar</span>
                      </a>

                      <Link
                        href={unit.href}
                        aria-label={`Conhecer clínica ${unit.fullName}`}
                        className="group/cta inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-3 py-2 text-xs font-semibold text-white transition hover:bg-navy-elevated"
                      >
                        <span>Conhecer clínica</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover/cta:translate-x-0.5" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Honest Governance Footnote */}
        <Reveal delay={0.2}>
          <p className="mt-7 text-right text-xs leading-relaxed text-brand-gray">
            Fotografias das unidades exibidas em caráter provisório para
            apresentação comercial. Nenhuma unidade é identificada como matriz
            nesta etapa.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
