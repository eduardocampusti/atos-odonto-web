"use client";

import { Calendar } from "lucide-react";
import {
  useBooking,
  type BookingPrefill,
} from "@/components/booking/BookingContext";

interface BookingTriggerButtonProps {
  label: string;
  prefill?: BookingPrefill;
  variant?: "red" | "navy" | "outline-light";
  className?: string;
}

export function BookingTriggerButton({
  label,
  prefill,
  variant = "red",
  className = "",
}: BookingTriggerButtonProps) {
  const { openBooking } = useBooking();

  const variantClasses =
    variant === "red"
      ? "bg-brand-red text-white shadow-[var(--shadow-red-cta)] hover:bg-brand-red-dark"
      : variant === "navy"
        ? "bg-navy text-white hover:bg-navy-elevated"
        : "border border-white/30 bg-white/[0.05] text-white hover:border-white/60 hover:bg-white/[0.12]";

  const buttonClass = [
    "inline-flex items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-sm font-semibold transition",
    variantClasses,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      onClick={() => openBooking(prefill)}
      className={buttonClass}
    >
      <Calendar className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </button>
  );
}
