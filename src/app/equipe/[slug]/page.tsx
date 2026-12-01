import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  FileText,
  Info,
  MapPin,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { BookingTriggerButton } from "@/components/booking/BookingTriggerButton";
import { getTeamMemberBySlug, TEAM_MEMBERS } from "@/data/team";
import { getUnitBySlug } from "@/data/units";

interface ProfessionalPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TEAM_MEMBERS.filter((member) => !member.isLeader).map((member) => ({
    slug: member.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProfessionalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) {
    return { title: "Profissional não encontrado" };
  }
  return {
    title: `${member.name} — Equipe Atos Odonto`,
    description: `${member.name} (${member.practiceAreaLabel} · ${member.cro}) — informações e procedimentos divulgados na rede Atos Odonto, sujeitos à validação.`,
  };
}

export default async function ProfessionalProfilePage({
  params,
}: ProfessionalPageProps) {
  const { slug } = await params;
  if (slug === "dr-tiago-sodre") {
    redirect("/dr-tiago");
  }

  const member = getTeamMemberBySlug(slug);
  if (!member) {
    notFound();
  }

  const memberUnits = member.units
    .map((u) => getUnitBySlug(u))
    .filter((u): u is NonNullable<typeof u> => Boolean(u));

  const primaryUnitSlug =
    member.units.length === 1 ? member.units[0] : undefined;

  const otherMembers = TEAM_MEMBERS.filter(
    (other) => other.slug !== member.slug && !other.isLeader
  ).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Profile Editorial Hero */}
        <section className="relative overflow-hidden bg-navy pb-16 pt-30 text-white sm:pb-20 sm:pt-34">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute right-0 top-1/4 h-[480px] w-[480px] rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,127,224,0.45) 0%, rgba(6,26,56,0) 70%)",
              }}
            />
            <AtosSymbolWatermark
              className="absolute -left-16 bottom-[-60px] h-[360px] w-[360px]"
              opacityClassName="opacity-[0.09]"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <Link
              href="/#equipe"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-blue-light uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar para nossa equipe</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Preserved Official 16:10 WebP Portrait */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-navy-deep shadow-2xl">
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={member.photoSrc}
                      alt={member.photoAlt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 bg-navy-deep/95 px-5 py-3.5 text-xs">
                    <span className="font-semibold text-white">
                      {member.cro}
                    </span>
                    <span className="text-white/65">
                      Conteúdo sujeito à validação
                    </span>
                  </div>
                </div>
              </div>

              {/* Core Profile Details */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-blue/15 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
                  <Stethoscope className="h-3.5 w-3.5" />
                  <span>{member.practiceAreaLabel}</span>
                </div>

                <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
                  {member.name}
                </h1>

                <p className="mt-4 max-w-2xl text-base leading-[1.75] text-white/82">
                  {member.sourceSummary}
                </p>

                {/* Metadata Summary Row */}
                <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-white/12 bg-white/[0.04] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
                      Registro profissional
                    </dt>
                    <dd className="mt-1 font-semibold text-white">
                      {member.cro}
                    </dd>
                    <p className="mt-0.5 text-xs text-white/65">
                      {member.croNote}
                    </p>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
                      Unidade anunciada
                    </dt>
                    <dd className="mt-1 font-semibold text-white">
                      {member.unitDisplayLabel}
                    </dd>
                    <p className="mt-0.5 text-xs text-white/65">
                      {member.unitStatusNote}
                    </p>
                  </div>
                </dl>

                {/* Actions */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingTriggerButton
                    label="Solicitar atendimento"
                    prefill={{
                      unitSlug: primaryUnitSlug,
                      specialtyId: member.bookingSpecialtyId,
                      professionalName: member.name,
                      professionalArea: member.practiceAreaLabel,
                      professionalProcedures: member.procedures,
                    }}
                  />
                  {memberUnits.map((unit) => (
                    <Link
                      key={unit.slug}
                      href={unit.href}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white transition hover:border-white/50 hover:bg-white/[0.1]"
                    >
                      <MapPin className="h-4 w-4 text-brand-blue-light" />
                      <span>Ver unidade {unit.city}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Announced Procedures & Governance Blocks */}
        <section className="bg-ice py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Procedures Announced in Clinic Materials */}
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-brand-red uppercase">
                  Materiais de divulgação
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  Procedimentos divulgados
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                  Lista reproduzida conforme os materiais de divulgação
                  fornecidos. Os procedimentos abaixo não configuram título de
                  especialidade e estão sujeitos à confirmação clínica.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {member.procedures.map((procedure) => (
                    <li
                      key={procedure}
                      className="flex items-center justify-between gap-3 rounded-xl border border-line bg-ice/70 px-4 py-3 text-sm font-medium text-navy"
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-brand-blue"
                        />
                        <span>{procedure}</span>
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-line bg-ice/60 p-4 text-xs leading-relaxed text-slate-muted">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <p>
                    <strong className="font-semibold text-navy">
                      Atendimento mediante confirmação da recepção:
                    </strong>{" "}
                    as datas que constavam em anúncios anteriores são
                    históricas e não representam agenda atual. A recepção da
                    unidade confirma disponibilidade e horários diretamente com
                    o paciente.
                  </p>
                </div>
              </div>

              {/* Validation & Pending Biography / Credentials Column */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-2.5 text-brand-blue">
                    <FileText className="h-5 w-5" />
                    <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                      Formação e biografia oficial
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                    Área preparada para receber formação acadêmica, registros
                    de especialidade confirmados no CRO e biografia aprovada
                    pela clínica. Nenhuma credencial ou formação adicional foi
                    inferida nesta etapa.
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-2.5 text-brand-blue">
                    <ShieldCheck className="h-5 w-5" />
                    <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                      Notas de validação
                    </h2>
                  </div>
                  <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-muted">
                    {member.validationNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-blue" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Other Team Members */}
            <div className="mt-14">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-brand-red uppercase">
                    Rede Atos Odonto
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold text-navy sm:text-3xl">
                    Outros profissionais da equipe
                  </h2>
                </div>
                <Link
                  href="/#equipe"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-navy sm:text-sm"
                >
                  <span>Ver todos</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {otherMembers.map((other) => (
                  <Link
                    key={other.slug}
                    href={other.profileHref}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:border-brand-blue/40 hover:shadow-[var(--shadow-card-hover)]"
                  >
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-navy">
                      <Image
                        src={other.photoSrc}
                        alt={other.photoAlt}
                        fill
                        sizes="110px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-base font-semibold text-navy">
                        {other.name}
                      </p>
                      <p className="truncate text-xs font-medium text-brand-blue">
                        {other.practiceAreaLabel}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-muted">
                        {other.cro} · {other.unitDisplayLabel}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-brand-gray transition group-hover:translate-x-0.5 group-hover:text-brand-blue" />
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
