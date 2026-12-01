"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Award,
  Calendar,
  Filter,
  Info,
  MapPin,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import {
  PRACTICE_AREA_FILTERS,
  PROCEDURE_FILTERS,
  TEAM_CATALOG_META,
  TEAM_MEMBERS,
  type PracticeAreaId,
  type ProcedureFilterId,
  type TeamMemberProfile,
} from "@/data/team";
import { CLINIC_UNITS, type UnitSlug } from "@/data/units";
import { Reveal } from "@/components/motion/Reveal";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { useBooking } from "@/components/booking/BookingContext";

export function TeamSection() {
  const { openBooking } = useBooking();
  const [cityFilter, setCityFilter] = useState<UnitSlug | "all">("all");
  const [areaFilter, setAreaFilter] = useState<PracticeAreaId | "all">("all");
  const [procedureFilter, setProcedureFilter] = useState<
    ProcedureFilterId | "all"
  >("all");

  const filteredMembers = useMemo(() => {
    return TEAM_MEMBERS.filter((member) => {
      const matchesCity =
        cityFilter === "all" || member.units.includes(cityFilter);
      const matchesArea =
        areaFilter === "all" || member.practiceAreaId === areaFilter;
      const matchesProcedure =
        procedureFilter === "all" ||
        member.procedureFilterIds.includes(procedureFilter);
      return matchesCity && matchesArea && matchesProcedure;
    });
  }, [cityFilter, areaFilter, procedureFilter]);

  const leaderCard = filteredMembers.find((m) => m.isLeader) ?? null;
  const standardCards = filteredMembers.filter((m) => !m.isLeader);

  const selectedCityObj =
    cityFilter === "all"
      ? null
      : CLINIC_UNITS.find((u) => u.slug === cityFilter) ?? null;

  const hasActiveFilters =
    cityFilter !== "all" || areaFilter !== "all" || procedureFilter !== "all";

  const resetFilters = () => {
    setCityFilter("all");
    setAreaFilter("all");
    setProcedureFilter("all");
  };

  const handleRequestAppointment = (member: TeamMemberProfile) => {
    const prefillUnit: UnitSlug | undefined =
      cityFilter !== "all"
        ? cityFilter
        : member.units.length === 1
          ? member.units[0]
          : undefined;

    openBooking({
      unitSlug: prefillUnit,
      specialtyId: member.bookingSpecialtyId,
      professionalName: member.name,
      professionalArea: member.practiceAreaLabel,
      professionalProcedures: member.procedures,
    });
  };

  return (
    <section
      id="equipe"
      aria-labelledby="equipe-heading"
      className="relative bg-ice py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-brand-red uppercase">
                  Nossa equipe
                </p>
                <span
                  aria-hidden="true"
                  className="h-px w-16 bg-brand-red/60"
                />
              </div>
              <h2
                id="equipe-heading"
                className="mt-3 font-serif text-[2.15rem] leading-[1.12] font-semibold tracking-[-0.015em] text-navy sm:text-[2.7rem]"
              >
                Corpo clínico multidisciplinar
              </h2>
              <p className="mt-3 text-[15px] leading-[1.7] text-slate-muted">
                Conheça os profissionais apresentados nos materiais da Atos
                Odonto, suas áreas de atuação, registros profissionais e
                procedimentos divulgados por unidade.
              </p>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-xs leading-relaxed text-slate-muted lg:max-w-md">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
              <p>{TEAM_CATALOG_META.notice}</p>
            </div>
          </div>
        </Reveal>

        {/* Interactive Filters Bar: Units + Practice Area + Procedures */}
        <Reveal delay={0.08}>
          <div className="mt-10 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-6">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Filter 1: Units */}
              <div className="lg:col-span-5">
                <div className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-brand-gray uppercase">
                  <MapPin className="h-3.5 w-3.5 text-brand-blue" />
                  <span>Unidade</span>
                </div>
                <div
                  role="group"
                  aria-label="Filtrar equipe por unidade"
                  className="flex flex-wrap gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => setCityFilter("all")}
                    aria-pressed={cityFilter === "all"}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      cityFilter === "all"
                        ? "bg-navy text-white shadow-xs"
                        : "bg-ice text-navy hover:bg-navy/10"
                    }`}
                  >
                    Todas as unidades
                  </button>
                  {CLINIC_UNITS.map((unit) => (
                    <button
                      key={unit.slug}
                      type="button"
                      onClick={() => setCityFilter(unit.slug)}
                      aria-pressed={cityFilter === unit.slug}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        cityFilter === unit.slug
                          ? "bg-navy text-white shadow-xs"
                          : "bg-ice text-navy hover:bg-navy/10"
                      }`}
                    >
                      {unit.city}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter 2: Practice Area */}
              <div className="border-t border-line pt-4 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div className="mb-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-brand-gray uppercase">
                    <Filter className="h-3.5 w-3.5 text-brand-blue" />
                    <span>Área de atuação</span>
                  </div>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-semibold text-brand-red hover:underline"
                    >
                      Limpar filtros
                    </button>
                  )}
                </div>
                <div
                  role="group"
                  aria-label="Filtrar equipe por área de atuação"
                  className="flex flex-wrap gap-1.5"
                >
                  <button
                    type="button"
                    onClick={() => setAreaFilter("all")}
                    aria-pressed={areaFilter === "all"}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      areaFilter === "all"
                        ? "bg-brand-blue text-white shadow-xs"
                        : "bg-ice text-navy hover:bg-navy/10"
                    }`}
                  >
                    Todas
                  </button>
                  {PRACTICE_AREA_FILTERS.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setAreaFilter(area.id)}
                      aria-pressed={areaFilter === area.id}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        areaFilter === area.id
                          ? "bg-brand-blue text-white shadow-xs"
                          : "bg-ice text-navy hover:bg-navy/10"
                      }`}
                    >
                      {area.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Filter 3: Announced Procedures */}
            <div className="mt-5 border-t border-line pt-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-brand-gray uppercase">
                  <Sparkles className="h-3.5 w-3.5 text-brand-blue" />
                  <span>Procedimentos divulgados</span>
                </div>
                <span className="text-xs font-medium text-slate-muted">
                  Exibindo{" "}
                  <strong className="font-semibold text-navy">
                    {filteredMembers.length}
                  </strong>{" "}
                  de {TEAM_MEMBERS.length} profissionais
                </span>
              </div>

              <div
                role="group"
                aria-label="Filtrar equipe por procedimentos divulgados"
                className="flex flex-wrap gap-1.5"
              >
                <button
                  type="button"
                  onClick={() => setProcedureFilter("all")}
                  aria-pressed={procedureFilter === "all"}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    procedureFilter === "all"
                      ? "bg-navy text-white shadow-xs"
                      : "bg-ice text-navy hover:bg-navy/10"
                  }`}
                >
                  Todos
                </button>
                {PROCEDURE_FILTERS.map((proc) => (
                  <button
                    key={proc.id}
                    type="button"
                    onClick={() => setProcedureFilter(proc.id)}
                    aria-pressed={procedureFilter === proc.id}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      procedureFilter === proc.id
                        ? "bg-brand-blue text-white shadow-xs"
                        : "border border-line/80 bg-white text-slate-muted hover:border-navy/30 hover:text-navy"
                    }`}
                  >
                    {proc.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Honest Contextual City Note */}
            {selectedCityObj && (
              <div className="mt-4 flex items-start gap-2 border-t border-line/80 pt-3.5 text-xs leading-relaxed text-slate-muted">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                <p>
                  Exibindo apenas profissionais anunciados em materiais de
                  divulgação de{" "}
                  <strong className="font-semibold text-navy">
                    {selectedCityObj.fullName}
                  </strong>
                  . Nenhum vínculo é inferido automaticamente; a escala por
                  unidade do Dr. Tiago Sodré e eventuais atendimentos em
                  múltiplas clínicas serão atualizados após validação oficial.
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Results Grid */}
        {filteredMembers.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-2xl border border-line bg-white p-8 text-center shadow-[var(--shadow-card)] sm:p-12"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-ice text-brand-blue">
              <MapPin className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">
              {selectedCityObj
                ? `Escala individual em ${selectedCityObj.fullName} aguardando validação`
                : "Nenhum profissional encontrado para os filtros combinados"}
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-slate-muted">
              {selectedCityObj
                ? `Os materiais de divulgação recebidos até esta etapa não listam vínculos individuais específicos para ${selectedCityObj.city}. Não exibimos profissionais sem confirmação para evitar informações imprecisas.`
                : "Ajuste os filtros de unidade, área de atuação ou procedimento para visualizar os profissionais divulgados na rede Atos Odonto."}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {selectedCityObj && (
                <button
                  type="button"
                  onClick={() => openBooking({ unitSlug: selectedCityObj.slug })}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Solicitar atendimento em {selectedCityObj.city}</span>
                </button>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-2 rounded-lg border border-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
              >
                <span>Ver toda a equipe</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="mt-8 space-y-6">
            {/* 1st Featured Card: Dr. Tiago Sodré — Leadership Treatment */}
            <AnimatePresence mode="popLayout">
              {leaderCard && (
                <motion.article
                  key={leaderCard.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative overflow-hidden rounded-2xl border border-brand-blue/30 bg-white shadow-[var(--shadow-editorial)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]"
                >
                  {/* Top Institutional Leadership Hairline */}
                  <div
                    aria-hidden="true"
                    className="h-1 w-full bg-gradient-to-r from-navy via-brand-blue to-brand-red"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Standardized Official Portrait Panel */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-navy lg:col-span-5 lg:aspect-auto lg:min-h-[300px]">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            "radial-gradient(circle at 52% 28%, rgba(0,127,224,0.38), transparent 64%), linear-gradient(180deg, #0D2954 0%, #061A38 100%)",
                        }}
                      />
                      <AtosSymbolWatermark
                        className="absolute -right-8 top-4 h-52 w-52"
                        opacityClassName="opacity-[0.15]"
                      />
                      <Image
                        src={leaderCard.photoSrc}
                        alt={leaderCard.photoAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-contain object-bottom px-6 pt-5 transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      <div className="absolute left-4 top-4 z-20">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-blue/40 bg-navy-deep/85 px-3 py-1 text-[10px] font-semibold tracking-wider text-brand-blue-light uppercase backdrop-blur-md">
                          <Award className="h-3 w-3" />
                          <span>Liderança Clínica · Atos Odonto</span>
                        </span>
                      </div>
                    </div>

                    {/* Editorial Details Panel */}
                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <h3 className="font-serif text-[1.75rem] leading-tight font-semibold text-navy sm:text-[1.95rem]">
                              {leaderCard.name}
                            </h3>
                            <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                              <Stethoscope className="h-4 w-4" />
                              <span>{leaderCard.practiceAreaLabel}</span>
                            </p>
                          </div>
                          <span className="rounded-full border border-line bg-ice px-3 py-1 text-[11px] font-medium text-slate-muted">
                            Sujeito à validação final
                          </span>
                        </div>

                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-muted">
                          {leaderCard.sourceSummary}
                        </p>

                        <dl className="mt-5 grid grid-cols-1 gap-3 border-y border-line/80 py-4 text-xs sm:grid-cols-2">
                          <div>
                            <dt className="font-medium tracking-wider text-brand-gray uppercase">
                              Registro profissional
                            </dt>
                            <dd className="mt-1 font-semibold text-navy">
                              {leaderCard.cro}
                              <span className="ml-1.5 font-normal text-slate-muted">
                                · a validar
                              </span>
                            </dd>
                          </div>
                          <div>
                            <dt className="font-medium tracking-wider text-brand-gray uppercase">
                              Unidades de atendimento
                            </dt>
                            <dd className="mt-1 font-medium text-navy">
                              {leaderCard.unitDisplayLabel}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Link
                          href={leaderCard.profileHref}
                          className="inline-flex items-center justify-center gap-2 rounded-lg border border-navy/25 bg-white px-5 py-3 text-xs font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white sm:text-sm"
                        >
                          <span>Conhecer profissional</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleRequestAppointment(leaderCard)}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-red px-5 py-3 text-xs font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark sm:text-sm"
                        >
                          <Calendar className="h-4 w-4" />
                          <span>Solicitar atendimento</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>

            {/* Symmetrical 3-Column Professional Cards Grid (6 Real Portraits) */}
            {standardCards.length > 0 && (
              <motion.div
                layout
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {standardCards.map((member) => {
                    const previewProcedures = member.procedures.slice(0, 3);
                    const remainingCount =
                      member.procedures.length - previewProcedures.length;

                    return (
                      <motion.article
                        key={member.id}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                      >
                        {/* Standardized 16:10 WebP Portrait Container (Exact 960x600 Ratio — Zero Distortion) */}
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                          <Image
                            src={member.photoSrc}
                            alt={member.photoAlt}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                          {/* Subtle lower gradient edge for seamless visual grounding */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy-deep/55 to-transparent"
                          />

                          {/* Discreet Unit Pill over Portrait Corner */}
                          <div className="absolute bottom-3 left-3.5 z-10">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-deep/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                              <MapPin className="h-3 w-3 text-brand-blue-light" />
                              <span>{member.unitDisplayLabel}</span>
                            </span>
                          </div>
                        </div>

                        {/* Uniform Card Body with Bottom-Aligned Actions */}
                        <div className="flex flex-1 flex-col p-6">
                          <div>
                            <h3 className="font-serif text-[1.32rem] leading-snug font-semibold text-navy">
                              {member.name}
                            </h3>
                            <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
                              <Stethoscope className="h-3.5 w-3.5 shrink-0" />
                              <span>{member.practiceAreaLabel}</span>
                            </p>
                          </div>

                          {/* Structured Professional Metadata */}
                          <dl className="mt-4 space-y-2 border-y border-line/80 py-3.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <dt className="font-medium text-brand-gray">
                                Registro
                              </dt>
                              <dd className="font-semibold text-navy">
                                {member.cro}
                              </dd>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <dt className="shrink-0 font-medium text-brand-gray">
                                Unidade anunciada
                              </dt>
                              <dd className="text-right font-medium text-slate-muted">
                                {member.unitDisplayLabel}
                              </dd>
                            </div>
                          </dl>

                          {/* Concise Announced Procedures Preview (Consistent Height Across All Rows) */}
                          <div className="mt-4 flex min-h-[54px] flex-wrap content-start gap-1.5">
                            {previewProcedures.map((proc) => (
                              <span
                                key={proc}
                                className="rounded-md bg-ice px-2.5 py-1 text-[11px] font-medium text-slate-muted"
                              >
                                {proc}
                              </span>
                            ))}
                            {remainingCount > 0 && (
                              <span className="rounded-md border border-line bg-white px-2 py-1 text-[11px] font-semibold text-navy">
                                +{remainingCount}
                              </span>
                            )}
                          </div>

                          {/* Consistent Dual Actions Anchored to Bottom — Stacked Below XL to Prevent Any Text Clipping on Tablet */}
                          <div className="mt-auto grid grid-cols-1 gap-2.5 pt-5 xl:grid-cols-2">
                            <Link
                              href={member.profileHref}
                              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-navy/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                            >
                              <span>Conhecer profissional</span>
                              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => handleRequestAppointment(member)}
                              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-navy px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-red"
                            >
                              <Calendar className="h-3.5 w-3.5 shrink-0" />
                              <span>Solicitar atendimento</span>
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
