"use client";

import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Clock,
  MapPin,
  Stethoscope,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useBooking } from "@/components/booking/BookingContext";

const STEPS = [
  {
    number: "01",
    title: "Escolha sua unidade",
    description:
      "Selecione entre as clínicas da Atos Odonto em Ipupiara, Brotas de Macaúbas ou Morpará na Bahia.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Escolha o atendimento desejado",
    description:
      "Informe a especialidade de interesse ou solicite uma avaliação odontológica inicial com nossa equipe.",
    icon: Stethoscope,
  },
  {
    number: "03",
    title: "Solicite o agendamento",
    description:
      "Envie sua solicitação de atendimento. A recepção da unidade escolhida fará o retorno para confirmar o melhor horário.",
    icon: CalendarCheck,
  },
] as const;

export function HowToBookSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="como-agendar"
      aria-labelledby="como-agendar-heading"
      className="relative bg-ice py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-brand-red/60"
              />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-red uppercase">
                Como agendar
              </p>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-brand-red/60"
              />
            </div>
            <h2
              id="como-agendar-heading"
              className="mt-3 font-serif text-[2.15rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy sm:text-[2.7rem]"
            >
              Agendamento simples, confirmado pela nossa recepção
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-slate-muted">
              Um fluxo organizado em três passos para facilitar o seu pedido de
              consulta sem perder o atendimento próximo e humano das nossas
              unidades.
            </p>
          </div>
        </Reveal>

        {/* Three Steps Horizontal Architecture */}
        <div className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Subtle connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[16%] right-[16%] top-11 hidden h-px bg-gradient-to-r from-brand-blue/15 via-brand-blue/45 to-brand-blue/15 md:block"
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.09} y={20}>
                <div className="relative flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white shadow-sm">
                      <Icon className="h-5 w-5 text-brand-blue-light" />
                    </span>
                    <span className="font-serif text-3xl font-semibold text-navy/15">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-[1.4rem] font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-slate-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Clear Reception Confirmation Notice + Interactive Demo Trigger */}
        <Reveal delay={0.18}>
          <div className="mt-10 flex flex-col justify-between gap-6 rounded-2xl border border-navy/12 bg-white p-6 shadow-[var(--shadow-card)] lg:flex-row lg:items-center lg:px-8 lg:py-6">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/[0.09] text-brand-blue">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy">
                  Confirmação realizada exclusivamente pela recepção
                </h3>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-muted">
                  A consulta não é confirmada automaticamente pelo site e nenhum
                  horário é exibido como livre sem integração com a agenda real.
                  Após o pedido, a equipe de recepção da unidade escolhida
                  confirma a disponibilidade e agenda seu horário.
                </p>
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => openBooking()}
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-lg bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark"
            >
              <Calendar className="h-4 w-4" />
              <span>Simular solicitação</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
