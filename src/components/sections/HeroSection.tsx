"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Calendar, MapPin, Star, Users } from "lucide-react";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { useBooking } from "@/components/booking/BookingContext";

const HERO_PILLARS = [
  {
    id: "tecnologia",
    label: "Tratamentos com tecnologia",
    icon: "tooth" as const,
  },
  {
    id: "equipe",
    label: "Equipe especializada",
    icon: "users" as const,
  },
  {
    id: "humanizado",
    label: "Atendimento humanizado",
    icon: "star" as const,
  },
] as const;

function PillarIcon({ type }: { type: "tooth" | "users" | "star" }) {
  if (type === "tooth") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5 text-white/95"
      >
        <path
          d="M8.4 4.5C6.1 4.5 4.8 6.4 5.1 9C5.4 11.6 6.4 13.6 7.1 17.6C7.5 19.7 8.4 20.8 9.4 20.8C10.3 20.8 10.9 19.2 11.4 17.2C11.7 16.2 12.3 16.2 12.6 17.2C13.1 19.2 13.7 20.8 14.6 20.8C15.6 20.8 16.5 19.7 16.9 17.6C17.6 13.6 18.6 11.6 18.9 9C19.2 6.4 17.9 4.5 15.6 4.5C14.1 4.5 13.1 5.4 12 5.4C10.9 5.4 9.9 4.5 8.4 4.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (type === "users") {
    return <Users className="h-5 w-5 stroke-[1.5] text-white/95" />;
  }
  return <Star className="h-5 w-5 stroke-[1.5] text-white/95" />;
}

export function HeroSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="inicio"
      aria-label="Apresentação principal Atos Odonto"
      className="relative overflow-hidden bg-navy pt-20 text-white sm:pt-24 lg:pt-22"
    >
      {/* Layer 1: Warm Architectural Clinic Bokeh Atmosphere on Right — Faithful to Approved Mockup Warm-vs-Navy Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <Image
            src="/images/hero-clinic-atmosphere.jpg"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover object-right opacity-30 sm:opacity-38 lg:opacity-75"
          />
          {/* Smooth horizontal dissolve from #061A38 on left into warm architectural bokeh on right */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #061A38 0%, rgba(6,26,56,0.92) 22%, rgba(6,26,56,0.34) 52%, rgba(6,26,56,0.38) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(6,26,56,0.72) 0%, rgba(6,26,56,0.12) 32%, rgba(6,26,56,0.18) 76%, rgba(6,26,56,0.78) 100%)",
            }}
          />
        </div>

        {/* Layer 2: Sculptural Brand Blue Rim Glow Behind Portrait */}
        <div
          className="absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.36) 0%, rgba(6,26,56,0) 72%)",
          }}
        />
        <div
          className="absolute left-[48%] top-[14%] h-[580px] w-[580px] -translate-x-1/2 rounded-full opacity-50 blur-3xl lg:left-[52%]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.5) 0%, rgba(0,127,224,0.16) 44%, rgba(6,26,56,0) 74%)",
          }}
        />

        {/* Layer 3: Official Atos Odonto Brand Symbol Watermark */}
        <ParallaxLayer
          offset={16}
          className="absolute left-[38%] top-[12%] h-[420px] w-[420px] -translate-x-1/2 sm:h-[520px] sm:w-[520px] lg:left-[47%] lg:top-[9%] lg:h-[580px] lg:w-[580px]"
        >
          <AtosSymbolWatermark opacityClassName="opacity-[0.22]" />
        </ParallaxLayer>
      </div>

      {/* Main Hero Grid Container */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-5 lg:min-h-[620px] lg:grid-cols-12 lg:gap-4 xl:min-h-[675px]">
          {/* Left Editorial Column */}
          <div className="self-center pb-1 pt-4 sm:pt-6 lg:col-span-5 lg:pb-16 lg:pt-8 xl:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-4"
            >
              <span className="text-[11px] font-semibold tracking-[0.26em] text-white/82 uppercase sm:text-xs">
                Rede Atos Odonto
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gradient-to-r from-white/55 to-transparent sm:w-24"
              />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.68,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 font-serif tracking-[-0.015em] text-white sm:mt-5"
            >
              <span className="block text-[2.3rem] leading-[1.06] font-semibold sm:text-[3.1rem] lg:text-[3.15rem] xl:text-[3.8rem]">
                Excelência em odontologia.
              </span>
              <span className="mt-1.5 block text-[1.95rem] leading-[1.12] font-normal italic text-brand-blue-light sm:text-[2.65rem] lg:text-[2.45rem] xl:whitespace-nowrap xl:text-[2.95rem]">
                Cuidado em cada sorriso.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-[490px] text-[14.5px] leading-[1.68] text-white/84 sm:mt-6 sm:text-base"
            >
              Três clínicas, uma equipe multidisciplinar e o compromisso de
              oferecer cuidado odontológico personalizado.
            </motion.p>

            {/* Hero Primary & Secondary Actions */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => openBooking()}
                className="group inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-lg bg-brand-red px-6 py-3.5 text-[15px] font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark"
              >
                <Calendar className="h-4 w-4 shrink-0" />
                <span>Agendar consulta</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.button>

              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.985 }}>
                <Link
                  href="#unidades"
                  className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-white/30 bg-white/[0.04] px-6 py-3.5 text-[15px] font-medium text-white backdrop-blur-sm transition hover:border-white/55 hover:bg-white/[0.11] sm:w-auto"
                >
                  <MapPin className="h-4 w-4 shrink-0 text-brand-blue-light" />
                  <span>Conheça nossas clínicas</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Discreet Regional Presence Marker */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.36 }}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/62 sm:mt-8"
            >
              <span className="font-semibold tracking-wider text-brand-blue-light uppercase">
                Bahia
              </span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
              <span>Ipupiara</span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
              <span>Brotas de Macaúbas</span>
              <span aria-hidden="true" className="text-white/30">
                •
              </span>
              <span>Morpará</span>
            </motion.div>
          </div>

          {/* Center-Right Protagonist Portrait: Official Photograph of Dr. Tiago Sodré Anchored Cleanly to Bottom Curve */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto -mb-5 flex w-full max-w-[350px] items-end justify-center self-end sm:max-w-[430px] lg:col-span-4 lg:-mb-6 lg:max-w-none xl:col-span-4"
          >
            {/* Subtle soft ambient glow behind shoulders for sculptural depth */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-8 top-12 rounded-full bg-brand-blue/20 blur-3xl"
            />
            <div className="relative w-full lg:-mx-8 xl:-mx-14">
              <Image
                src="/images/dr-tiago-hero-cutout.webp"
                alt="Dr. Tiago Sodré — Implantodontista à frente da rede Atos Odonto"
                width={1646}
                height={2048}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 430px, 580px"
                className="relative z-10 mx-auto block h-auto max-h-[430px] w-auto object-contain object-bottom drop-shadow-[0_24px_38px_rgba(4,17,38,0.52)] sm:max-h-[520px] lg:max-h-[600px] xl:max-h-[665px]"
              />
            </div>

            {/* Mobile/Tablet Discreet Signature Bar Overlayed Cleanly on Portrait Base */}
            <div className="absolute bottom-9 left-2 right-2 z-20 flex items-center justify-between rounded-xl border border-white/15 bg-navy-deep/85 px-4 py-3 backdrop-blur-md lg:hidden">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-8 w-[2px] rounded-full bg-brand-red"
                />
                <div>
                  <p className="text-sm font-semibold leading-tight text-white">
                    Dr. Tiago Sodré
                  </p>
                  <p className="text-xs text-white/75">Implantodontista</p>
                </div>
              </div>
              <Link
                href="/dr-tiago"
                className="text-xs font-semibold text-brand-blue-light hover:underline"
              >
                Perfil
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Subtle Pillars & Discreet Doctor Identification (Desktop) */}
          <div className="hidden flex-col justify-between self-stretch pb-16 pt-12 lg:col-span-3 lg:flex xl:pb-20 xl:pt-16">
            <motion.ul
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ml-auto space-y-5"
            >
              {HERO_PILLARS.map((pillar) => (
                <li
                  key={pillar.id}
                  className="flex items-center gap-4 text-left"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-navy-deep/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-md">
                    <PillarIcon type={pillar.icon} />
                  </span>
                  <span className="max-w-[148px] text-[14px] leading-snug font-medium text-white drop-shadow-[0_1px_6px_rgba(4,17,38,0.85)]">
                    {pillar.label}
                  </span>
                </li>
              ))}
            </motion.ul>

            {/* Discreet Doctor Identification with Official Red Hairline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.38,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ml-auto mt-10 flex items-center gap-3.5 rounded-xl bg-navy-deep/35 px-4 py-2.5 backdrop-blur-[3px]"
            >
              <span
                aria-hidden="true"
                className="h-11 w-[2px] shrink-0 rounded-full bg-brand-red"
              />
              <div>
                <p className="text-[19px] leading-tight font-semibold tracking-[-0.01em] text-white">
                  Dr. Tiago Sodré
                </p>
                <p className="mt-0.5 text-[14px] text-white/80">
                  Implantodontista
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Ultra-Subtle Architectural Bottom Transition matching the approved mockup */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 36"
          fill="none"
          preserveAspectRatio="none"
          className="block h-[22px] w-full sm:h-[30px]"
        >
          <path
            d="M0 10C360 32 1080 32 1440 10V36H0V10Z"
            fill="#F3F6FA"
          />
        </svg>
      </div>
    </section>
  );
}
