import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BranchProvider } from "../context/BranchContext";
import { LanguageProvider } from "../context/LanguageContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Spa Miu | Asian Wellness in Algiers & Oran",
  description:
    "Traditional Chinese-inspired massages, hammam, and luxury relaxation in Chéraga and Bir El Djir.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-[#FAF6F3] text-[#3A2E2B] antialiased">
        {children}
        <LanguageProvider>
          <BranchProvider>{children}</BranchProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
