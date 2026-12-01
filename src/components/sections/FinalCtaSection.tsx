"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/booking/BookingContext";

export function FinalCtaSection() {
  const { openBooking } = useBooking();

  return (
    <section
      aria-labelledby="cta-final-heading"
      className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Ambient Photography & Architectural Brand Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src="/images/hero-clinic-atmosphere.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(115deg, rgba(6,26,56,0.96) 0%, rgba(6,26,56,0.88) 55%, rgba(4,17,38,0.94) 100%)",
          }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.42) 0%, rgba(6,26,56,0) 70%)",
          }}
        />
        <AtosSymbolWatermark
          className="absolute -right-12 top-1/2 h-[380px] w-[380px] -translate-y-1/2"
          opacityClassName="opacity-[0.12]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1060px] px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-brand-blue-light uppercase">
            Atos Odonto · Bahia
          </p>

          <h2
            id="cta-final-heading"
            className="mt-4 font-serif text-[2.4rem] leading-[1.08] font-semibold tracking-[-0.015em] text-white sm:text-[3.2rem] lg:text-[3.6rem]"
          >
            Seu próximo sorriso começa aqui.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-[1.72] text-white/80 sm:text-lg">
            Escolha a unidade Atos Odonto em Ipupiara, Brotas de Macaúbas ou
            Morpará e solicite seu atendimento com o acolhimento da nossa
            equipe.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => openBooking()}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-lg bg-brand-red px-7 py-4 text-[15px] font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark sm:w-auto"
            >
              <Calendar className="h-4 w-4" />
              <span>Solicitar atendimento</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>

            <motion.div
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              className="w-full sm:w-auto"
            >
              <Link
                href="/#unidades"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg border border-white/30 bg-white/[0.05] px-7 py-4 text-[15px] font-medium text-white backdrop-blur-sm transition hover:border-white/55 hover:bg-white/[0.12] sm:w-auto"
              >
                <MapPin className="h-4 w-4 text-brand-blue-light" />
                <span>Escolher unidade</span>
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
