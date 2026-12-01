"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import { useBooking, type BookingPrefill } from "./BookingContext";
import { CLINIC_UNITS, type UnitSlug } from "@/data/units";
import { SPECIALTIES } from "@/data/specialties";
import { SpecialtyIcon } from "@/components/icons/SpecialtyIcon";

type Step = 1 | 2 | 3;

function getInitialStep(prefill: BookingPrefill): Step {
  if (prefill.unitSlug && prefill.selectedProcedure) return 3;
  if (prefill.unitSlug && prefill.specialtyId && !prefill.professionalProcedures?.length) {
    return 3;
  }
  if (prefill.unitSlug) return 2;
  return 1;
}

function getInitialServiceLabel(prefill: BookingPrefill): string | null {
  if (prefill.selectedProcedure) return prefill.selectedProcedure;
  if (prefill.specialtyId) {
    return (
      SPECIALTIES.find((s) => s.id === prefill.specialtyId)?.name ?? null
    );
  }
  return null;
}

export function BookingDemoModal() {
  const { isOpen, sessionId, prefill, closeBooking } = useBooking();

  return (
    <AnimatePresence>
      {isOpen && (
        <BookingDemoModalDialog
          key={sessionId}
          prefill={prefill}
          closeBooking={closeBooking}
        />
      )}
    </AnimatePresence>
  );
}

function BookingDemoModalDialog({
  prefill,
  closeBooking,
}: {
  prefill: BookingPrefill;
  closeBooking: () => void;
}) {
  const [step, setStep] = useState<Step>(() => getInitialStep(prefill));
  const [selectedUnit, setSelectedUnit] = useState<UnitSlug | null>(
    () => prefill.unitSlug ?? null
  );
  const [selectedService, setSelectedService] = useState<string | null>(() =>
    getInitialServiceLabel(prefill)
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeBooking();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeBooking]);

  const currentUnitObj = CLINIC_UNITS.find((u) => u.slug === selectedUnit);
  const hasCustomProcedures =
    Boolean(prefill.professionalProcedures) &&
    (prefill.professionalProcedures?.length ?? 0) > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-demo-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.16 }}
        onClick={closeBooking}
        className="fixed inset-0 bg-navy-deep/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="relative bg-navy px-6 py-5 text-white sm:px-8 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-brand-blue/40 bg-brand-blue/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-light" />
                Fluxo Demonstrativo · Sem Envio Real
              </div>
              <h2
                id="booking-demo-title"
                className="font-serif text-2xl font-semibold tracking-tight sm:text-[1.7rem]"
              >
                Solicitar agendamento
              </h2>
              <p className="mt-1 text-sm text-white/75">
                Simulação navegável da jornada do paciente. A confirmação é
                sempre realizada pela recepção da unidade.
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeBooking}
              aria-label="Fechar janela de solicitação de agendamento"
              className="rounded-lg border border-white/15 bg-white/5 p-2 text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Stepper */}
          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              { num: 1 as Step, label: "1. Unidade" },
              { num: 2 as Step, label: "2. Atendimento" },
              { num: 3 as Step, label: "3. Solicitação" },
            ].map((item) => {
              const active = step === item.num;
              const done = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => {
                    if (item.num === 1) setStep(1);
                    if (item.num === 2 && selectedUnit) setStep(2);
                    if (item.num === 3 && selectedUnit && selectedService)
                      setStep(3);
                  }}
                  disabled={
                    (item.num === 2 && !selectedUnit) ||
                    (item.num === 3 && (!selectedUnit || !selectedService))
                  }
                  className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    active
                      ? "border-brand-blue bg-brand-blue/20 text-white"
                      : done
                        ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/15"
                        : "border-white/10 bg-white/[0.03] text-white/45"
                  }`}
                >
                  {done && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue-light" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
          {prefill.professionalName && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-line bg-ice px-4 py-3 text-xs text-navy">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
              <div>
                <p>
                  Profissional selecionado:{" "}
                  <strong className="font-semibold">
                    {prefill.professionalName}
                  </strong>
                  {prefill.professionalArea
                    ? ` · ${prefill.professionalArea}`
                    : ""}
                  .
                </p>
                <p className="mt-0.5 text-slate-muted">
                  Disponibilidade, datas e unidade serão confirmadas
                  exclusivamente pela recepção.
                </p>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-xs font-semibold tracking-widest text-brand-red uppercase">
                  Passo 01 de 03
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
                  Escolha sua unidade na Bahia
                </h3>
                <p className="mt-1 text-sm text-slate-muted">
                  Selecione a clínica Atos Odonto mais conveniente para o seu
                  atendimento.
                </p>

                <div className="mt-5 grid gap-3">
                  {CLINIC_UNITS.map((unit) => {
                    const isSelected = selectedUnit === unit.slug;
                    return (
                      <button
                        key={unit.slug}
                        type="button"
                        onClick={() => {
                          setSelectedUnit(unit.slug);
                          setStep(2);
                        }}
                        className={`group flex items-center justify-between rounded-xl border p-4 text-left transition ${
                          isSelected
                            ? "border-brand-blue bg-brand-blue/[0.06] ring-1 ring-brand-blue"
                            : "border-line bg-white hover:border-brand-blue/50 hover:bg-ice/60"
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition ${
                              isSelected
                                ? "bg-navy text-white"
                                : "bg-ice text-navy group-hover:bg-navy group-hover:text-white"
                            }`}
                          >
                            <MapPin className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-semibold text-navy">
                              {unit.fullName}
                            </p>
                            <p className="text-xs font-medium tracking-wider text-brand-gray uppercase">
                              {unit.unitTypeLabel}
                            </p>
                            <p className="mt-1 text-xs text-slate-muted">
                              {unit.address}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-gray transition group-hover:translate-x-0.5 group-hover:text-brand-blue" />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-xs font-semibold tracking-widest text-brand-red uppercase">
                  Passo 02 de 03
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
                  Escolha o atendimento desejado
                </h3>
                <p className="mt-1 text-sm text-slate-muted">
                  {hasCustomProcedures
                    ? `Procedimentos divulgados para ${prefill.professionalName} na triagem inicial para a recepção de `
                    : "Opções para orientar a triagem inicial antes da validação pela recepção de "}
                  <strong className="font-semibold text-navy">
                    {currentUnitObj?.city}
                  </strong>
                  .
                </p>

                {hasCustomProcedures ? (
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {prefill.professionalProcedures?.map((procedure) => {
                      const isSelected = selectedService === procedure;
                      return (
                        <button
                          key={procedure}
                          type="button"
                          onClick={() => {
                            setSelectedService(procedure);
                            setStep(3);
                          }}
                          className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-brand-blue bg-brand-blue/[0.06] ring-1 ring-brand-blue"
                              : "border-line bg-white hover:border-brand-blue/50 hover:bg-ice/60"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ice text-brand-blue">
                              <Stethoscope className="h-4 w-4" />
                            </span>
                            <span className="truncate text-sm font-semibold text-navy">
                              {procedure}
                            </span>
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-brand-gray" />
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService("Avaliação odontológica inicial");
                        setStep(3);
                      }}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition sm:col-span-2 ${
                        selectedService === "Avaliação odontológica inicial"
                          ? "border-brand-blue bg-brand-blue/[0.06] ring-1 ring-brand-blue"
                          : "border-line bg-ice/70 hover:border-brand-blue/50"
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          Avaliação odontológica inicial
                        </p>
                        <p className="text-xs text-slate-muted">
                          Orientação clínica para definir o plano de tratamento
                          mais adequado.
                        </p>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SPECIALTIES.map((spec) => {
                      const isSelected = selectedService === spec.name;
                      return (
                        <button
                          key={spec.id}
                          type="button"
                          onClick={() => {
                            setSelectedService(spec.name);
                            setStep(3);
                          }}
                          className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                            isSelected
                              ? "border-brand-blue bg-brand-blue/[0.06] ring-1 ring-brand-blue"
                              : "border-line bg-white hover:border-brand-blue/50 hover:bg-ice/60"
                          }`}
                        >
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice text-navy">
                            <SpecialtyIcon id={spec.id} className="h-6 w-6" />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-navy">
                              {spec.name}
                            </p>
                            <p className="truncate text-xs text-slate-muted">
                              {spec.shortSummary}
                            </p>
                          </div>
                        </button>
                      );
                    })}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedService("Avaliação odontológica inicial");
                        setStep(3);
                      }}
                      className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition sm:col-span-2 ${
                        selectedService === "Avaliação odontológica inicial"
                          ? "border-brand-blue bg-brand-blue/[0.06] ring-1 ring-brand-blue"
                          : "border-line bg-ice/70 hover:border-brand-blue/50"
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                        <Calendar className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          Avaliação odontológica inicial
                        </p>
                        <p className="text-xs text-slate-muted">
                          Ideal quando o paciente deseja orientação clínica para
                          definir o plano de tratamento.
                        </p>
                      </div>
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-xs font-semibold tracking-widest text-brand-red uppercase">
                  Passo 03 de 03 · Resumo Demonstrativo
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-navy">
                  Solicitação pronta para a etapa de integração
                </h3>

                <div className="mt-4 rounded-xl border border-line bg-ice p-5">
                  <dl className="grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium tracking-wider text-brand-gray uppercase">
                        Unidade selecionada
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy">
                        {currentUnitObj?.fullName ?? "A definir"}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium tracking-wider text-brand-gray uppercase">
                        Atendimento desejado
                      </dt>
                      <dd className="mt-0.5 font-semibold text-navy">
                        {selectedService ?? "A definir"}
                      </dd>
                    </div>
                    {prefill.professionalName && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-medium tracking-wider text-brand-gray uppercase">
                          Profissional de referência
                        </dt>
                        <dd className="mt-0.5 font-semibold text-navy">
                          {prefill.professionalName}
                          {prefill.professionalArea
                            ? ` — ${prefill.professionalArea}`
                            : ""}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-4 flex items-start gap-2.5 border-t border-line pt-4 text-xs leading-relaxed text-slate-muted">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <p>
                      <strong className="font-semibold text-navy">
                        Confirmação pela recepção:
                      </strong>{" "}
                      esta plataforma não confirma consultas automaticamente,
                      não exibe horários como disponíveis e não utiliza datas
                      históricas de anúncios como agenda atual. Na versão
                      operacional, a recepção da unidade receberá o pedido e
                      confirmará data e horário diretamente com o paciente.
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-3 rounded-xl border border-brand-blue/25 bg-brand-blue/[0.05] p-4 text-xs leading-relaxed text-navy">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <div>
                    <p className="font-semibold">
                      Ambiente de apresentação comercial (Modo Demonstração)
                    </p>
                    <p className="mt-1 text-slate-muted">
                      Nenhum dado pessoal é coletado, armazenado ou enviado
                      nesta etapa. O formulário completo e a conexão com os
                      canais oficiais da Atos Odonto serão habilitados nas
                      próximas missões.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t border-line bg-ice/70 px-6 py-4 sm:px-8">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-navy transition hover:bg-navy/5"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </button>
          ) : (
            <span className="text-xs text-brand-gray">
              Etapa 1 de 3 · Seleção demonstrativa
            </span>
          )}

          <button
            type="button"
            onClick={closeBooking}
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-elevated"
          >
            {step === 3 ? "Concluir simulação" : "Fechar"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
