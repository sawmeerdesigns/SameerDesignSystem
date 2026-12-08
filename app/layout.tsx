import type { Metadata } from "next";
import { SITE } from "@/app/site/nav";
import { Manrope, Roboto_Mono } from "next/font/google";
import { DirectionProvider } from "@/components/foundations/direction/direction";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Sameer Design System",
  description: "A React design system for your interface: components, AI patterns and tokens, built from Figma with React Aria and Tailwind CSS.",
};

// Dark is the default and ships in the markup; a saved "light" choice is applied before first paint, so nothing flashes.
const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" dir="ltr" className={`dark ${manrope.variable} ${robotoMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-surface-primary font-sans text-text-primary">
        <DirectionProvider locale="en-US">{children}</DirectionProvider>
      </body>
    </html>
  );
}
