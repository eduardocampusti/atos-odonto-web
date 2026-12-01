import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText, MapPin, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AtosSymbolWatermark } from "@/components/brand/AtosSymbolWatermark";
import { BookingTriggerButton } from "@/components/booking/BookingTriggerButton";
import { CLINIC_UNITS } from "@/data/units";
import { SITE_CONFIG } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Dr. Tiago Sodré — Implantodontista",
  description:
    "Página institucional exclusiva preparada para o conteúdo oficial do Dr. Tiago Sodré, implantodontista à frente da rede Atos Odonto na Bahia.",
};

export default function DoctorProfilePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Editorial Hero */}
        <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,127,224,0.45) 0%, rgba(6,26,56,0) 70%)",
              }}
            />
            <AtosSymbolWatermark
              className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2"
              opacityClassName="opacity-[0.1]"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <Link
              href="/#dr-tiago"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-blue-light uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar para a página inicial</span>
            </Link>

            <div className="mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[400px] overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-navy-elevated to-navy-deep shadow-2xl">
                  <div className="relative flex aspect-[4/4.6] items-end justify-center px-6 pt-8">
                    <Image
                      src="/images/dr-tiago-hero-cutout.webp"
                      alt="Fotografia oficial do Dr. Tiago Sodré, Implantodontista"
                      width={1646}
                      height={2048}
                      loading="eager"
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="h-full w-auto object-contain object-bottom"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.22em] text-brand-blue-light uppercase">
                  Liderança Clínica · Rede Atos Odonto
                </p>
                <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
                  {SITE_CONFIG.leader.name}
                </h1>
                <p className="mt-2 text-lg font-medium text-brand-blue-light">
                  {SITE_CONFIG.leader.specialty}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-[1.78] text-white/82">
                  Implantodontista à frente da rede Atos Odonto, com clínicas em
                  Ipupiara, Brotas de Macaúbas e Morpará na Bahia. Esta página
                  exclusiva foi estruturada para apresentar sua biografia
                  oficial, formação acadêmica e registros profissionais assim
                  que validados.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <BookingTriggerButton
                    label="Solicitar atendimento"
                    prefill={{
                      specialtyId: "implantodontia",
                      professionalName: "Dr. Tiago Sodré",
                      professionalArea: "Implantodontista",
                      professionalProcedures: ["Implantodontia"],
                    }}
                  />
                  <Link
                    href="/#unidades"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-white/[0.1]"
                  >
                    <MapPin className="h-4 w-4 text-brand-blue-light" />
                    <span>Ver unidades da rede</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Official Pending Sections Architecture */}
        <section className="bg-ice py-16 sm:py-20">
          <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <ShieldCheck className="h-5 w-5" />
                  <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                    Registro profissional
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  <strong className="text-navy">CRO-BA 10967</strong> — consta
                  no rodapé das artes fornecidas e permanece sujeito à validação
                  final antes da publicação em produção.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <FileText className="h-5 w-5" />
                  <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                    Formação e trajetória
                  </h2>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                  Bloco editorial pronto para receber graduação,
                  especializações, atualizações clínicas e história à frente da
                  Atos Odonto — sem dados fictícios.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2.5 text-brand-blue">
                  <MapPin className="h-5 w-5" />
                  <h2 className="text-sm font-semibold tracking-wider text-navy uppercase">
                    Unidades da rede
                  </h2>
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-muted">
                  {CLINIC_UNITS.map((u) => (
                    <li key={u.slug}>
                      <Link
                        href={u.href}
                        className="font-medium text-navy hover:text-brand-blue"
                      >
                        {u.fullName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
