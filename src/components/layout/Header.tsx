"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { AtosLogo } from "@/components/brand/AtosLogo";
import { SITE_CONFIG } from "@/data/site-config";
import { CLINIC_UNITS } from "@/data/units";
import { useBooking } from "@/components/booking/BookingContext";

export function Header() {
  const pathname = usePathname();
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [unitsOpen, setUnitsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileUnitsOpen, setMobileUnitsOpen] = useState(true);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownItemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const openedByHoverAtRef = useRef<number>(0);
  const closeTimeoutRef = useRef<number | null>(null);
  const dropdownMenuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setUnitsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (unitsOpen) {
          setUnitsOpen(false);
          dropdownButtonRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [unitsOpen, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleDropdownMouseEnter = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (!unitsOpen) {
      openedByHoverAtRef.current = Date.now();
      setUnitsOpen(true);
    }
  };

  const handleDropdownMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setUnitsOpen(false);
    }, 140);
  };

  const handleDropdownTriggerClick = () => {
    if (Date.now() - openedByHoverAtRef.current < 450) {
      setUnitsOpen(true);
      return;
    }
    setUnitsOpen((prev) => !prev);
  };

  const handleDropdownTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setUnitsOpen(true);
      window.setTimeout(() => dropdownItemRefs.current[0]?.focus(), 30);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setUnitsOpen(true);
      window.setTimeout(
        () => dropdownItemRefs.current[CLINIC_UNITS.length]?.focus(),
        30
      );
    }
  };

  const handleDropdownItemKeyDown = (
    event: React.KeyboardEvent<HTMLAnchorElement>,
    index: number
  ) => {
    const total = CLINIC_UNITS.length + 1;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      dropdownItemRefs.current[(index + 1) % total]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      dropdownItemRefs.current[(index - 1 + total) % total]?.focus();
    } else if (event.key === "Home") {
      event.preventDefault();
      dropdownItemRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      dropdownItemRefs.current[total - 1]?.focus();
    }
  };

  const isHome = pathname === "/";
  const isUnitsRoute = pathname.startsWith("/unidades");
  const isDoctorRoute = pathname.startsWith("/dr-tiago");
  const isTeamRoute = pathname.startsWith("/equipe");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-navy/95 py-2.5 shadow-[0_12px_36px_-18px_rgba(4,17,38,0.85)] backdrop-blur-xl lg:py-3"
            : "border-b border-white/[0.08] bg-navy/35 py-3.5 backdrop-blur-sm lg:bg-transparent lg:py-4 lg:backdrop-blur-none xl:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-7 lg:gap-4 lg:px-8 xl:px-10">
          {/* Official Brand Logo */}
          <Link
            href="/"
            aria-label="Atos Odonto — Página inicial"
            className="relative z-10 flex shrink-0 items-center rounded-lg focus-visible:outline-offset-4"
          >
            <AtosLogo
              variant="dark"
              priority
              height={scrolled ? 36 : 40}
              className="transition-all duration-300 xl:scale-105 xl:origin-left"
            />
          </Link>

          {/* Desktop Navigation — Single-Line Precision from 1024px to 1920px+ */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-0.5 lg:flex xl:gap-2"
          >
            {SITE_CONFIG.navigation.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={handleDropdownMouseEnter}
                    onMouseLeave={handleDropdownMouseLeave}
                  >
                    <button
                      ref={dropdownButtonRef}
                      type="button"
                      aria-expanded={unitsOpen}
                      aria-haspopup="menu"
                      aria-controls={dropdownMenuId}
                      onClick={handleDropdownTriggerClick}
                      onKeyDown={handleDropdownTriggerKeyDown}
                      className={`group inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium tracking-[0.01em] transition xl:gap-1.5 xl:px-3.5 xl:text-[14px] ${
                        isUnitsRoute || unitsOpen
                          ? "text-white"
                          : "text-white/85 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 text-white/70 transition-transform duration-200 ${
                          unitsOpen ? "rotate-180 text-brand-blue-light" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {unitsOpen && (
                        <motion.div
                          id={dropdownMenuId}
                          role="menu"
                          aria-label="Unidades Atos Odonto na Bahia"
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{
                            duration: 0.18,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute left-1/2 top-full mt-2 w-[340px] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-navy-deep/95 p-2 shadow-[0_24px_56px_-18px_rgba(4,17,38,0.85)] backdrop-blur-xl"
                        >
                          <div className="px-3 pb-2 pt-2">
                            <p className="text-[11px] font-semibold tracking-[0.16em] text-brand-blue-light uppercase">
                              Três clínicas na Bahia
                            </p>
                          </div>

                          <div className="space-y-1">
                            {CLINIC_UNITS.map((unit, idx) => (
                              <Link
                                key={unit.slug}
                                ref={(el) => {
                                  dropdownItemRefs.current[idx] = el;
                                }}
                                href={unit.href}
                                role="menuitem"
                                onClick={() => setUnitsOpen(false)}
                                onKeyDown={(e) =>
                                  handleDropdownItemKeyDown(e, idx)
                                }
                                className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/[0.08] focus-visible:bg-white/[0.08]"
                              >
                                <div className="flex items-start gap-3">
                                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-brand-blue-light transition group-hover:border-brand-blue/50 group-hover:bg-brand-blue/20">
                                    <MapPin className="h-4 w-4" />
                                  </span>
                                  <div>
                                    <p className="text-sm font-semibold text-white">
                                      {unit.fullName}
                                    </p>
                                    <p className="text-[11px] tracking-wider text-white/60 uppercase">
                                      {unit.unitTypeLabel}
                                    </p>
                                  </div>
                                </div>
                                <ArrowRight className="mt-2 h-3.5 w-3.5 shrink-0 text-white/40 transition group-hover:translate-x-0.5 group-hover:text-brand-blue-light" />
                              </Link>
                            ))}
                          </div>

                          <div className="mt-2 border-t border-white/10 pt-2">
                            <Link
                              ref={(el) => {
                                dropdownItemRefs.current[CLINIC_UNITS.length] =
                                  el;
                              }}
                              href="/#unidades"
                              role="menuitem"
                              onClick={() => setUnitsOpen(false)}
                              onKeyDown={(e) =>
                                handleDropdownItemKeyDown(
                                  e,
                                  CLINIC_UNITS.length
                                )
                              }
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-brand-blue-light transition hover:bg-white/[0.06]"
                            >
                              <span>Comparar as três unidades</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive =
                (item.href === "/#inicio" && isHome) ||
                (item.href === "/#dr-tiago" && isDoctorRoute) ||
                (item.href === "/#equipe" && isTeamRoute);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-[13px] font-medium tracking-[0.01em] transition xl:px-3.5 xl:text-[14px] ${
                    isActive ? "text-white" : "text-white/85 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-brand-red xl:inset-x-3.5"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Primary Red CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openBooking()}
              className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-brand-red px-3.5 py-2 text-[13px] font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark sm:inline-flex xl:gap-2.5 xl:px-5 xl:py-2.5 xl:text-[14px]"
            >
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Agendar consulta</span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Fechar menu" : "Abrir menu de navegação"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition hover:bg-white/15 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer — Rendered Outside <header> so fixed positioning covers full viewport */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy-deep/80 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Menu móvel"
              className="fixed inset-y-0 right-0 flex w-full max-w-[340px] flex-col border-l border-white/10 bg-navy-deep text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <AtosLogo variant="dark" height={34} />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Fechar menu móvel"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-5">
                <ul className="space-y-1">
                  {SITE_CONFIG.navigation.map((item) => {
                    if (item.hasDropdown) {
                      return (
                        <li key={item.label} className="pt-1">
                          <button
                            type="button"
                            onClick={() => setMobileUnitsOpen((v) => !v)}
                            aria-expanded={mobileUnitsOpen}
                            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-white transition hover:bg-white/[0.06]"
                          >
                            <span>{item.label}</span>
                            <ChevronDown
                              className={`h-4 w-4 text-brand-blue-light transition-transform ${
                                mobileUnitsOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileUnitsOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="ml-3 mt-1 space-y-1 border-l border-white/15 pl-3">
                                  {CLINIC_UNITS.map((unit) => (
                                    <Link
                                      key={unit.slug}
                                      href={unit.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-white/85 transition hover:bg-white/[0.06] hover:text-white"
                                    >
                                      <span>{unit.fullName}</span>
                                      <ArrowRight className="h-3.5 w-3.5 text-brand-blue-light" />
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    }

                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-xl px-3 py-3 text-base font-medium text-white/90 transition hover:bg-white/[0.06] hover:text-white"
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-[11px] font-semibold tracking-widest text-brand-blue-light uppercase">
                    Modo Demonstração
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    Apresentação comercial da rede Atos Odonto. Agendamentos
                    passam sempre por confirmação da recepção local.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBooking();
                  }}
                  className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-brand-red px-5 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-red-cta)] transition hover:bg-brand-red-dark"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Agendar consulta</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
