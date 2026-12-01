import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Estrutura institucional da Política de Privacidade da rede Atos Odonto em modo demonstração.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="bg-navy pb-14 pt-32 text-white sm:pt-36">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-blue-light uppercase transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Voltar para a página inicial</span>
            </Link>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-blue/15 px-3.5 py-1 text-[11px] font-semibold tracking-wider text-brand-blue-light uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Governança e LGPD · Modo Demonstração</span>
            </div>
            <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
              Política de Privacidade
            </h1>
            <p className="mt-3 text-base text-white/75">
              Documento institucional estruturado para a versão de apresentação
              comercial da rede Atos Odonto.
            </p>
          </div>
        </section>

        <section className="bg-ice py-14 sm:py-16">
          <div className="mx-auto max-w-4xl space-y-6 px-5 sm:px-8">
            <article className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                1. Ausência de coleta de dados nesta etapa
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                O portal encontra-se atualmente em fase de apresentação
                comercial (Modo Demonstração). Nenhum dado pessoal, mensagem de
                formulário, histórico clínico ou dado de contato é coletado,
                armazenado ou transmitido a terceiros durante a navegação.
              </p>
            </article>

            <article className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                2. Preparação para futuras funcionalidades (LGPD)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                Nas próximas etapas de evolução da plataforma — quando forem
                habilitados formulários de solicitação de agendamento e
                gerenciamento de unidades — esta página será atualizada com a
                redação jurídica definitiva da Atos Odonto, incluindo dados do
                controlador, finalidade do tratamento, canal do encarregado
                (DPO) e direitos do titular previstos na Lei nº 13.709/2018
                (LGPD).
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
