"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Calendar, FileCheck2, MapPin } from "lucide-react";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { Reveal } from "@/components/motion/Reveal";
import { SITE_CONFIG } from "@/data/site-config";
import { useBooking } from "@/components/booking/BookingContext";

export function DoctorHighlightSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="dr-tiago"
      aria-labelledby="dr-tiago-heading"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Brand Depth & Warm Rim Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute -right-24 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.45) 0%, rgba(6,26,56,0) 70%)",
          }}
        />
        <AtosSymbolWatermark
          className="absolute -left-24 bottom-[-80px] h-[440px] w-[440px]"
          opacityClassName="opacity-[0.08]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Portrait Composition */}
          <Reveal className="lg:col-span-5" y={26}>
            <div className="relative mx-auto max-w-[440px] lg:max-w-none">
              {/* Architectural offset frame */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 right-8 top-8 rounded-2xl border border-brand-blue/30"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-navy-elevated via-[#0A254B] to-navy-deep shadow-[0_32px_70px_-26px_rgba(4,17,38,0.85)]">
                {/* Ambient light behind portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 34%, rgba(0,127,224,0.34), transparent 64%)",
                  }}
                />
                <AtosSymbolWatermark
                  className="absolute -right-10 top-6 h-[270px] w-[270px]"
                  opacityClassName="opacity-[0.14]"
                />

                <div className="relative flex aspect-[4/4.6] items-end justify-center px-6 pt-8">
                  <Image
                    src="/images/dr-tiago-hero-cutout.webp"
                    alt="Retrato oficial do Dr. Tiago Sodré, Implantodontista da Atos Odonto"
                    width={1646}
                    height={2048}
                    sizes="(max-width: 1024px) 90vw, 480px"
                    className="relative z-10 h-full w-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(4,17,38,0.5)]"
                  />
                </div>

                {/* Portrait Editorial Footer Plate */}
                <div className="relative z-20 flex items-center justify-between border-t border-white/10 bg-navy-deep/90 px-6 py-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-9 w-[2px] rounded-full bg-brand-red"
                    />
                    <div>
                      <p className="font-serif text-lg font-semibold leading-tight text-white">
                        {SITE_CONFIG.leader.name}
                      </p>
                      <p className="text-xs tracking-wider text-brand-blue-light uppercase">
                        {SITE_CONFIG.leader.specialty}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[10px] font-medium tracking-wider text-white/70 uppercase">
                    Foto oficial
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative Column (Strictly Factual — Zero Fabricated Bio) */}
          <Reveal className="lg:col-span-7" delay={0.1} y={24}>
            <div className="flex items-center gap-4">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-brand-blue-light uppercase">
                Conheça o Dr. Tiago
              </p>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-brand-blue/50"
              />
            </div>

            <h2
              id="dr-tiago-heading"
              className="mt-4 font-serif text-[2.25rem] leading-[1.1] font-semibold tracking-[-0.015em] text-white sm:text-[2.85rem] lg:text-[3.1rem]"
            >
              Liderança clínica dedicada ao cuidado de excelência.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-[1.78] text-white/82 sm:text-[17px]">
              À frente da rede <strong className="font-semibold text-white">Atos Odonto</strong>, o{" "}
              <strong className="font-semibold text-white">Dr. Tiago Sodré</strong>,{" "}
              implantodontista, conduz uma proposta de atendimento odontológico
              baseada em rigor técnico, proximidade com o paciente e coordenação
              de uma equipe multidisciplinar nas três clínicas da rede na Bahia.
            </p>

            {/* Confirmed Factual Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2.5 text-brand-blue-light">
                  <MapPin className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase">
                    Atuação regional
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Direção clínica da rede presente em Ipupiara, Brotas de
                  Macaúbas e Morpará, unindo padrão técnico e acolhimento local.
                </p>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/[0.04] p-5">
                <div className="flex items-center gap-2.5 text-brand-blue-light">
                  <FileCheck2 className="h-4 w-4" />
                  <span className="text-xs font-semibold tracking-wider uppercase">
                    Conteúdo oficial em curadoria
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Biografia completa, formação acadêmica e validação final do{" "}
                  <span className="text-white">CRO-BA 10967</span> (presente nas
                  artes) serão publicados após confirmação oficial do Dr. Tiago.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
                <Link
                  href="/dr-tiago"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-ice sm:w-auto"
                >
                  <span>Acessar página do Dr. Tiago</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() =>
                  openBooking({
                    specialtyId: "implantodontia",
                    professionalName: "Dr. Tiago Sodré",
                  })
                }
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/[0.1]"
              >
                <Calendar className="h-4 w-4 text-brand-blue-light" />
                <span>Solicitar avaliação em Implantodontia</span>
              </motion.button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
