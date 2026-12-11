import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import { AppProviders } from "@/components/providers/app-providers";
import {
  ScrollProgressBar,
  ScrollToTopButton,
} from "@/components/motion/motion-primitives";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title:
    "JAY SHINDE | Creative Digital Creator, Cinematographer & Video Production Specialist",
  description:
    "Portfolio of Jay Shinde — Cinematographer, Professional Videographer, Video Editor (6+ years), Graphic Designer, Content Creator (18K+ Instagram audience), and Digital Promoter.",
  keywords: [
    "Jay Shinde",
    "Cinematographer",
    "Videographer",
    "Video Editor",
    "Graphic Designer",
    "Content Creator",
    "Digital Promoter",
    "Instagram Reels",
    "Brand Collaborations",
    "Business Promotions",
  ],
  openGraph: {
    title: "JAY SHINDE | Turning Ideas Into Creative Visual Experiences!",
    description:
      "Full-Service Creative Digital Creator & Video Production Specialist with 6+ years of editing experience and an 18K+ Instagram audience.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} ${syne.variable} ${jetbrains.variable} min-h-full flex flex-col bg-background font-sans text-foreground antialiased`}
      >
        <AppProviders>
          <ScrollProgressBar className="from-amber-400 via-primary to-amber-600" />
          {children}
          <ScrollToTopButton />
        </AppProviders>
      </body>
    </html>
  );
}
