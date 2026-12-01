"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { SpecialtyId } from "@/data/specialties";
import type { UnitSlug } from "@/data/units";

export interface BookingPrefill {
  unitSlug?: UnitSlug;
  specialtyId?: SpecialtyId;
  professionalName?: string;
  professionalArea?: string;
  professionalProcedures?: readonly string[];
  selectedProcedure?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  sessionId: number;
  prefill: BookingPrefill;
  openBooking: (prefill?: BookingPrefill) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState(0);
  const [prefill, setPrefill] = useState<BookingPrefill>({});

  const openBooking = useCallback((nextPrefill?: BookingPrefill) => {
    setPrefill(nextPrefill ?? {});
    setSessionId((prev) => prev + 1);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider
      value={{ isOpen, sessionId, prefill, openBooking, closeBooking }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking deve ser utilizado dentro de BookingProvider.");
  }
  return ctx;
}
