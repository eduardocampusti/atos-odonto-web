import Link from "next/link";
import { Clock, Globe, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { AtosLogo } from "@/components/brand/AtosLogo";
import { SITE_CONFIG } from "@/data/site-config";
import { CLINIC_UNITS } from "@/data/units";

export function Footer() {
  return (
    <footer
      id="contato"
      aria-label="Rodapé institucional Atos Odonto"
      className="border-t border-white/10 bg-navy-deep text-white"
    >
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Atos Odonto — Voltar ao início"
              className="inline-block"
            >
              <AtosLogo variant="dark" height={46} />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-[1.72] text-white/70">
              Rede odontológica regional na Bahia liderada pelo{" "}
              <span className="text-white/95">Dr. Tiago Sodré</span>,
              implantodontista. Três clínicas comprometidas com cuidado
              odontológico personalizado.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-brand-blue/10 px-3.5 py-1.5 text-[11px] font-medium text-brand-blue-light">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-blue-light" />
              <span>{SITE_CONFIG.demoBadgeLabel}</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/95 uppercase">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-brand-blue-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/dr-tiago"
                  className="transition hover:text-brand-blue-light"
                >
                  Página do Dr. Tiago
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidade"
                  className="transition hover:text-brand-blue-light"
                >
                  Política de privacidade
                </Link>
              </li>
            </ul>
          </div>

          {/* Units Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/95 uppercase">
              Nossas unidades
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              {CLINIC_UNITS.map((unit) => (
                <li key={unit.slug}>
                  <Link
                    href={unit.href}
                    className="group flex items-start gap-2.5 text-white/85 transition hover:text-brand-blue-light"
                  >
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-light" />
                    <span>
                      <span className="block font-medium">{unit.fullName}</span>
                      <span className="block text-xs text-white/50">
                        {unit.address}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts, Hours & Socials (Strict Zero-Fabrication Policy) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-white/95 uppercase">
              Contatos e horários
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-light" />
                <span>{SITE_CONFIG.contacts.whatsapp}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-light" />
                <span>{SITE_CONFIG.contacts.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-light" />
                <span>{SITE_CONFIG.contacts.hours}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue-light" />
                <span>{SITE_CONFIG.contacts.socialStatus}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Governance Bar */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Atos Odonto. Todos os direitos
            reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-blue-light" />
              <span>Nenhum dado pessoal coletado nesta etapa</span>
            </span>
            <Link
              href="/privacidade"
              className="text-white/75 underline-offset-4 transition hover:text-white hover:underline"
            >
              Política de privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
