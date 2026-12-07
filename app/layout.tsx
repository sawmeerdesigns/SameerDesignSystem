import type { Metadata } from "next";
import { Manrope, Roboto_Mono } from "next/font/google";
import { DirectionProvider } from "@/components/foundations/direction/direction";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono", display: "swap" });

export const metadata: Metadata = { title: "Sameer CRM design system", description: "Coded component library for Sameer CRM, built from the Figma design system." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" dir="ltr" className={`${manrope.variable} ${robotoMono.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-surface-primary font-sans text-text-primary">
        <DirectionProvider locale="en-US">{children}</DirectionProvider>
      </body>
    </html>
  );
}
