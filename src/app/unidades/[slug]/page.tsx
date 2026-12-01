import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Navigation,
  Phone,
  Stethoscope,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { BookingTriggerButton } from "@/components/booking/BookingTriggerButton";
import { UnitFacadeVisual } from "@/components/units/UnitFacadeVisual";
import { CLINIC_UNITS, getUnitBySlug } from "@/data/units";
import { SPECIALTIES } from "@/data/specialties";
import { getTeamMembersByUnit } from "@/data/team";

interface UnitPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CLINIC_UNITS.map((unit) => ({ slug: unit.slug }));
}

export async function generateMetadata({
  params,
}: UnitPageProps): Promise<Metadata> {
  const { slug } = await params;
  const unit = getUnitBySlug(slug);
  if (!unit) {
    return { title: "Unidade não encontrada" };
  }
  return {
    title: `Unidade ${unit.fullName}`,
    description: `Unidade Atos Odonto em ${unit.fullName} — ${unit.address}, CEP ${unit.cep}. Consulte localização no Google Maps, equipe divulgada e solicite atendimento.`,
  };
}

export default async function UnitPage({ params }: UnitPageProps) {
  const { slug } = await params;
  const unit = getUnitBySlug(slug);

  if (!unit) {
    notFound();
  }

  const otherUnits = CLINIC_UNITS.filter((item) => item.slug !== unit.slug);
  const unitProfessionals = getTeamMembersByUnit(unit.slug);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Unit Hero Banner */}
        <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="bg-architectural-grid absolute inset-0 opacity-60" />
            <AtosSymbolWatermark
              className="absolute -right-12 top-1/2 h-[380px] w-[380px] -translate-y-1/2"
              opacityClassName="opacity-[0.14]"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <Link
              href="/#unidades"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-blue-light uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar para todas as unidades</span>
            </Link>

            <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-blue/15 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>{unit.unitTypeLabel} · Modo Demonstração</span>
                </div>

                <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                  Atos Odonto — {unit.fullName}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                  {unit.shortDescription}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <BookingTriggerButton
                    label={`Solicitar atendimento em ${unit.city}`}
                    prefill={{ unitSlug: unit.slug }}
                  />
                  <a
                    href={unit.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Como chegar à unidade ${unit.fullName} pelo Google Maps`}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-white transition hover:border-brand-blue-light hover:bg-brand-blue/25"
                  >
                    <Navigation className="h-4 w-4 text-brand-blue-light" />
                    <span>Como chegar</span>
                  </a>
                  <Link
                    href="/#equipe"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-white/90 transition hover:border-white/45 hover:bg-white/[0.1]"
                  >
                    <span>Ver equipe</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Centralized Unit Facade Media Showcase */}
              <div className="lg:col-span-5">
                <div className="group/media relative flex aspect-[16/10] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-navy-deep p-5 shadow-2xl">
                  <UnitFacadeVisual
                    unit={unit}
                    priority
                    sizes="(max-width: 1024px) 100vw, 540px"
                  />
                  <div className="relative z-10 flex items-center justify-between pt-2 text-xs text-white/80">
                    <span className="font-semibold text-white">
                      {unit.fullName}
                    </span>
                    <span className="text-[11px] text-white/65">
                      CEP {unit.cep}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unit Confirmed & Pending Information Blocks */}
        <section className="bg-ice py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div>
                  <div className="flex items-center gap-2.5 text-brand-blue">
                    <MapPin className="h-5 w-5" />
                    <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                      Endereço oficial
                    </h2>
                  </div>
                  <a
                    href={unit.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Abrir endereço da unidade ${unit.fullName} no Google Maps`}
                    className="group mt-3 block rounded-lg transition hover:text-brand-blue"
                  >
                    <span className="block text-sm leading-relaxed font-medium text-navy group-hover:text-brand-blue">
                      {unit.address}
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-muted">
                      <span>CEP: {unit.cep}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-medium text-brand-blue group-hover:underline">
                        <span>Abrir no Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </span>
                  </a>
                </div>

                <a
                  href={unit.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Traçar rota para ${unit.fullName} no Google Maps`}
                  className="mt-4 inline-flex min-h-[40px] w-fit items-center gap-2 rounded-lg border border-brand-blue/25 bg-brand-blue/[0.07] px-4 py-2 text-xs font-semibold text-navy transition hover:border-brand-blue hover:bg-brand-blue hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Como chegar</span>
                </a>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <Clock className="h-5 w-5" />
                  <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                    Horários de funcionamento
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  {unit.hours}
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <Phone className="h-5 w-5" />
                  <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                    Recepção local
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  {unit.receptionChannel}
                </p>
              </div>
            </div>

            {/* Announced Team Members for This Unit (Strict Zero-Fabrication) */}
            <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-brand-red uppercase">
                    Equipe divulgada
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-navy">
                    Profissionais anunciados em {unit.city}
                  </h2>
                </div>
                <Link
                  href="/#equipe"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy"
                >
                  <span>Explorar toda a equipe</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {unitProfessionals.length > 0 ? (
                <>
                  <p className="mt-2 text-sm text-slate-muted">
                    Registros extraídos das artes de divulgação para{" "}
                    {unit.fullName}. Escalas, vínculos e demais profissionais da
                    unidade seguem sujeitos à validação final.
                  </p>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {unitProfessionals.map((prof) => (
                      <Link
                        key={prof.slug}
                        href={prof.profileHref}
                        className="group flex items-center gap-4 rounded-xl border border-line bg-ice/60 p-3.5 transition hover:border-brand-blue/40 hover:bg-white hover:shadow-[var(--shadow-card)]"
                      >
                        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-navy">
                          <Image
                            src={prof.photoSrc}
                            alt={prof.photoAlt}
                            fill
                            sizes="110px"
                            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-base font-semibold text-navy">
                            {prof.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 truncate text-xs font-medium text-brand-blue">
                            <Stethoscope className="h-3 w-3 shrink-0" />
                            <span>{prof.practiceAreaLabel}</span>
                          </p>
                          <p className="mt-1 text-[11px] text-slate-muted">
                            {prof.cro}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-brand-gray transition group-hover:translate-x-0.5 group-hover:text-brand-blue" />
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-line bg-ice/70 p-4 text-sm text-slate-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <p>
                    As artes de divulgação recebidas até esta etapa ainda não
                    listam vínculos nominais para {unit.fullName}. A equipe e as
                    escalas oficiais desta unidade serão publicadas após
                    validação da diretoria.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-navy">
                    Estrutura preparada para especialidades e equipe da unidade
                  </h2>
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-muted">
                    Esta página individual já está estruturada para receber o
                    mapa de localização, fotos reais dos consultórios, lista
                    confirmada de especialidades ofertadas em {unit.city} e a
                    escala oficial dos profissionais que atendem nesta clínica.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {SPECIALTIES.map((spec) => (
                      <span
                        key={spec.id}
                        className="rounded-full border border-line bg-ice px-3.5 py-1.5 text-xs font-medium text-navy"
                      >
                        {spec.name} · demonstração
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Links to the Other Two Units */}
            <div className="mt-12">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                Outras unidades da rede na Bahia
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {otherUnits.map((other) => (
                  <Link
                    key={other.slug}
                    href={other.href}
                    className="group flex items-center justify-between rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-brand-blue/40"
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-brand-red uppercase">
                        {other.unitTypeLabel}
                      </p>
                      <p className="mt-1 font-serif text-xl font-semibold text-navy">
                        {other.fullName}
                      </p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-brand-gray transition group-hover:translate-x-1 group-hover:text-brand-blue" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
