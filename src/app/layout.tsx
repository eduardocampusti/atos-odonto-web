import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { BookingProvider } from "@/components/booking/BookingContext";
import { BookingDemoModal } from "@/components/booking/BookingDemoModal";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Atos Odonto — Excelência em Odontologia na Bahia",
    template: "%s | Atos Odonto",
  },
  description:
    "Rede odontológica regional liderada pelo Dr. Tiago Sodré, implantodontista, com unidades em Ipupiara, Brotas de Macaúbas e Morpará na Bahia.",
  keywords: [
    "Atos Odonto",
    "Dr. Tiago Sodré",
    "Implantodontia",
    "Odontologia Bahia",
    "Ipupiara",
    "Brotas de Macaúbas",
    "Morpará",
  ],
};

export const viewport: Viewport = {
  themeColor: "#061A38",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <MotionProvider>
          <BookingProvider>
            {children}
            <BookingDemoModal />
          </BookingProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
