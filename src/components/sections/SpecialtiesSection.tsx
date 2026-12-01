"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Calendar, Info } from "lucide-react";
import {
  SPECIALTIES,
  SPECIALTIES_META,
  type SpecialtyId,
} from "@/data/specialties";
import { SpecialtyIcon } from "@/components/icons/SpecialtyIcon";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/booking/BookingContext";

export function SpecialtiesSection() {
  const { openBooking } = useBooking();
  const [selectedId, setSelectedId] = useState<SpecialtyId>("implantodontia");
  const [showAllDetails, setShowAllDetails] = useState(false);

  const activeSpecialty =
    SPECIALTIES.find((item) => item.id === selectedId) ?? SPECIALTIES[0];

  return (
    <section
      id="especialidades"
      aria-labelledby="especialidades-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-22 lg:py-26"
    >
      {/* Supporting Dental Interior Editorial Photograph on the Left Edge (Desktop), inspired by approved mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] max-w-[400px] xl:block"
      >
        <div className="relative h-full w-full">
          <Image
            src="/images/especialidades-apoio.jpg"
            alt=""
            fill
            sizes="400px"
            className="object-cover object-center"
          />
          {/* Graceful right & vertical fade into pure white surface */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.28) 62%, rgba(255,255,255,0.92) 92%, #FFFFFF 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 14%, rgba(255,255,255,0) 86%, rgba(255,255,255,0.92) 100%)",
            }}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-12">
          {/* Visual breathing column aligned with supporting photograph on xl screens */}
          <div className="hidden xl:col-span-3 xl:flex xl:flex-col xl:justify-end">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-navy/10 bg-white/85 px-3 py-1 text-[10px] font-medium tracking-wider text-slate-muted uppercase backdrop-blur-md">
              Imagem editorial de apoio
            </span>
          </div>

          {/* Specialties Header & Editorial Cards */}
          <div className="xl:col-span-9">
            <Reveal>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-4">
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-red uppercase">
                      Especialidades
                    </p>
                    <span
                      aria-hidden="true"
                      className="h-px w-20 bg-brand-red/60"
                    />
                  </div>
                  <h2
                    id="especialidades-heading"
                    className="mt-3 font-serif text-[2.1rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy sm:text-[2.65rem]"
                  >
                    Soluções completas em odontologia
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllDetails((prev) => !prev)}
                  className="inline-flex w-fit items-center gap-2.5 rounded-full border border-navy/25 bg-white px-5 py-2.5 text-xs font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white sm:text-sm"
                >
                  <span>
                    {showAllDetails
                      ? "Visualização compacta"
                      : "Ver todas as especialidades"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>

            {/* Mobile/Tablet Editorial Support Strip */}
            <Reveal delay={0.06} className="mt-6 xl:hidden">
              <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-line sm:h-52">
                <Image
                  src="/images/especialidades-apoio.jpg"
                  alt="Ambiente clínico odontológico ilustrativo de apoio editorial"
                  fill
                  sizes="(max-width: 1280px) 100vw, 400px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium tracking-wider text-navy uppercase backdrop-blur-sm">
                  Fotografia editorial ilustrativa de apoio
                </span>
              </div>
            </Reveal>

            {/* 6 Specialty Cards Grid — Mirrors mockup horizontal rhythm on desktop */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 xl:gap-3.5">
              {SPECIALTIES.map((specialty, index) => {
                const isSelected = selectedId === specialty.id;
                return (
                  <Reveal key={specialty.id} delay={index * 0.05} y={18}>
                    <motion.button
                      type="button"
                      whileHover={{ y: -5 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => setSelectedId(specialty.id)}
                      aria-pressed={isSelected}
                      className={`group flex h-full w-full flex-col items-center rounded-2xl border px-4 py-6 text-center transition-all duration-300 ${
                        isSelected
                          ? "border-brand-blue/50 bg-white shadow-[var(--shadow-card-hover)] ring-1 ring-brand-blue/25"
                          : "border-line/90 bg-white shadow-[var(--shadow-card)] hover:border-brand-blue/35 hover:shadow-[var(--shadow-card-hover)]"
                      }`}
                    >
                      <span
                        className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isSelected
                            ? "bg-brand-blue/[0.08] text-navy"
                            : "bg-ice/80 text-navy group-hover:bg-brand-blue/[0.08]"
                        }`}
                      >
                        <SpecialtyIcon
                          id={specialty.id}
                          className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
                        />
                      </span>

                      <h3 className="mt-4 text-[15px] leading-snug font-bold text-navy">
                        {specialty.name}
                      </h3>

                      <p className="mt-2 text-[12.5px] leading-[1.5] text-slate-muted">
                        {specialty.shortSummary}
                      </p>

                      <span
                        aria-hidden="true"
                        className={`mt-4 h-[2px] rounded-full transition-all duration-300 ${
                          isSelected
                            ? "w-8 bg-brand-blue"
                            : "w-4 bg-line group-hover:w-7 group-hover:bg-brand-blue/60"
                        }`}
                      />
                    </motion.button>
                  </Reveal>
                );
              })}
            </div>

            {/* Interactive Active Specialty Detail Drawer / Expanded View */}
            <AnimatePresence mode="wait">
              {showAllDetails ? (
                <motion.div
                  key="all-details"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  {SPECIALTIES.map((spec) => (
                    <div
                      key={spec.id}
                      className="flex flex-col justify-between rounded-2xl border border-line bg-ice/60 p-5"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-serif text-lg font-semibold text-navy">
                            {spec.name}
                          </h4>
                          <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-brand-gray uppercase">
                            Demonstração
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                          {spec.editorialDescription}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-line/80 pt-3">
                        <span className="text-[11px] text-brand-gray">
                          {spec.statusNote}
                        </span>
                        <button
                          type="button"
                          onClick={() => openBooking({ specialtyId: spec.id })}
                          className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy"
                        >
                          <span>Solicitar</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              ) : (
                activeSpecialty && (
                  <motion.div
                    key={activeSpecialty.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="mt-6 flex flex-col justify-between gap-5 rounded-2xl border border-line bg-ice/75 p-5 sm:flex-row sm:items-center sm:p-6"
                  >
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-serif text-xl font-semibold text-navy">
                          {activeSpecialty.name}
                        </span>
                        <span className="rounded-full border border-brand-blue/25 bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-brand-blue uppercase">
                          Estrutura demonstrativa
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                        {activeSpecialty.editorialDescription}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        openBooking({ specialtyId: activeSpecialty.id })
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-elevated"
                    >
                      <Calendar className="h-4 w-4 text-brand-blue-light" />
                      <span>Solicitar avaliação</span>
                    </button>
                  </motion.div>
                )
              )}
            </AnimatePresence>

            {/* Honest Demonstration Disclaimer */}
            <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-brand-gray">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
              <p>{SPECIALTIES_META.disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
