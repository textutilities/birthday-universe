import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { BirthdayLoader } from "@/components/layout/BirthdayLoader";
import { FloatingParticles } from "@/components/effects/FloatingParticles";
import { MusicController } from "@/components/effects/MusicController";
import { CustomCursor } from "@/components/effects/CustomCursor";
import { birthdayConfig } from "@/data/birthday";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${birthdayConfig.recipientName}'s Birthday Universe`,
  description: `A special birthday celebration for ${birthdayConfig.recipientName}`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full`}
      style={{ cursor: "none" }}
    >
      <body className="min-h-full">
        <BirthdayLoader />
        <FloatingParticles />
        <CustomCursor />
        <SiteHeader />
        <MobileNavigation />
        <main className="pt-20">
          {children}
        </main>
        <MusicController />
      </body>
    </html>
  );
}
