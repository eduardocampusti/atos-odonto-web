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
          className="absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.34) 0%, rgba(6,26,56,0) 72%)",
          }}
        />
        <div
          className="absolute left-[50%] top-[12%] h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-35 blur-3xl lg:left-[56%]"
          style={{
            background:
              "radial-gradient(circle, rgba(0,127,224,0.44) 0%, rgba(0,127,224,0.14) 44%, rgba(6,26,56,0) 74%)",
          }}
        />

        {/* Layer 3: Official Atos Odonto Brand Symbol Watermark — Discreet Opacity for Portrait Separation */}
        <ParallaxLayer
          offset={16}
          className="absolute left-[38%] top-[12%] h-[420px] w-[420px] -translate-x-1/2 sm:h-[520px] sm:w-[520px] lg:left-[44%] lg:top-[8%] lg:h-[580px] lg:w-[580px]"
        >
          <AtosSymbolWatermark opacityClassName="opacity-[0.14]" />
        </ParallaxLayer>
      </div>

      {/* Main Hero Grid Container */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12 md:gap-4 lg:min-h-[595px] xl:min-h-[675px]">
          {/* Left Editorial Column */}
          <div className="relative z-20 self-center pb-1 pt-4 sm:pt-6 md:col-span-12 md:pb-2 lg:col-span-5 lg:pb-12 lg:pt-6 xl:pb-20 xl:pt-8">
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
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/62 sm:mt-8 lg:max-w-[285px] xl:max-w-none"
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
            className="relative z-10 mx-auto -mb-5 flex w-full max-w-[350px] flex-col items-center justify-end self-end sm:max-w-[400px] md:col-span-7 md:mx-0 md:-mb-7 md:max-w-none md:items-start lg:col-span-4 lg:mx-auto lg:-mb-7 lg:flex-row lg:items-end lg:justify-center"
          >
            {/* Mobile Discreet Signature Strip Positioned Above Portrait — Preserves Full View of Face & Embroidered Jacket */}
            <div className="relative z-20 -mb-1 flex w-full items-center justify-between rounded-xl border border-white/15 bg-navy-deep/75 px-3.5 py-2.5 backdrop-blur-md md:hidden">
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

            <div className="relative flex shrink-0 items-end justify-center lg:-translate-x-[10px] xl:translate-x-[40px]">
              {/* Subtle CSS-only radial blue rim glow directly behind portrait for natural depth & edge separation */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 bottom-2 top-6 z-0 rounded-full blur-2xl lg:-inset-x-10 lg:top-8"
                style={{
                  background:
                    "radial-gradient(ellipse 68% 74% at 50% 45%, rgba(0,127,224,0.34) 0%, rgba(0,127,224,0.13) 46%, rgba(6,26,56,0) 76%)",
                }}
              />
              <Image
                src="/images/dr-tiago-hero-cutout.webp"
                alt="Dr. Tiago Sodré — Implantodontista à frente da rede Atos Odonto"
                width={1646}
                height={2048}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 440px, 600px"
                className="pointer-events-none relative z-10 block h-auto max-h-[395px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_24px_38px_rgba(4,17,38,0.52)] sm:max-h-[435px] md:max-h-[495px] lg:h-[clamp(584px,57vw,624px)] lg:max-h-none lg:max-w-none xl:h-[clamp(642px,49.5vw,678px)]"
              />
            </div>
          </motion.div>

          {/* Right Column: Subtle Pillars & Discreet Doctor Identification (Tablet & Desktop) */}
          <div className="relative z-20 hidden flex-col justify-between self-stretch pb-14 pt-6 md:col-span-5 md:flex lg:col-span-3 lg:pb-12 lg:pt-10 xl:pb-20 xl:pt-16">
            <motion.ul
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="ml-auto space-y-4 lg:space-y-5"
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
              className="ml-auto mt-8 flex items-center gap-3 rounded-xl border border-white/10 bg-navy-deep/45 px-3.5 py-2.5 backdrop-blur-sm lg:mt-10 xl:gap-3.5 xl:px-4"
            >
              <span
                aria-hidden="true"
                className="h-10 w-[2px] shrink-0 rounded-full bg-brand-red xl:h-11"
              />
              <div>
                <p className="whitespace-nowrap text-[17px] leading-tight font-semibold tracking-[-0.01em] text-white xl:text-[19px]">
                  Dr. Tiago Sodré
                </p>
                <p className="mt-0.5 text-[13px] text-white/80 xl:text-[14px]">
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
