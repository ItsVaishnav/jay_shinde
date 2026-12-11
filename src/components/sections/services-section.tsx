"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Camera,
  Check,
  Film,
  Globe,
  Megaphone,
  Palette,
  Smartphone,
  Sparkles,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  FadeIn,
  HoverCardLift,
  MOTION_EASE,
  ScrollSectionHeader,
} from "@/components/motion/motion-primitives";
import {
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const SERVICE_ICONS: Record<string, LucideIcon> = {
  "video-editing": Film,
  cinematography: Camera,
  "graphic-designing": Palette,
  "content-creation": Sparkles,
  "business-promotions": Store,
  "digital-app-promotions": Smartphone,
  "influencer-marketing": Megaphone,
  "website-solutions": Globe,
};

export function ServicesSection() {
  const [selectedId, setSelectedId] = useState<string>("all");

  const visibleServices: readonly ServiceCategory[] =
    selectedId === "all"
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((s) => s.id === selectedId);

  return (
    <section
      id="services"
      className="scroll-mt-20 border-y border-primary/15 bg-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollSectionHeader
            eyebrow="02 // My Services"
            title={
              <>
                Full-Spectrum{" "}
                <span className="text-gold-gradient">
                  Creative, Production &amp; Web
                </span>{" "}
                Services
              </>
            }
            subtitle="Everything brands, clothing stores, local shops, and mobile apps need — from shoot day and reels to portfolio & business websites."
            className="max-w-2xl"
          />

          {/* Mobile horizontal snap-scrollable filter rail; wraps cleanly on sm+ */}
          <FadeIn delay={0.06} className="w-full lg:w-auto">
            <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              <button
                type="button"
                onClick={() => setSelectedId("all")}
                className={cn(
                  "min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all",
                  selectedId === "all"
                    ? "border-primary bg-primary font-semibold text-primary-foreground shadow-xs"
                    : "border-primary/25 bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
                )}
              >
                All 8 Services
              </button>
              {SERVICE_CATEGORIES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedId(service.id)}
                  className={cn(
                    "min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all",
                    selectedId === service.id
                      ? "border-primary bg-primary font-semibold text-primary-foreground shadow-xs"
                      : "border-primary/25 bg-card text-muted-foreground hover:border-primary/60 hover:text-foreground"
                  )}
                >
                  {service.code}. {service.title.split(" & ")[0]}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>

        <motion.div
          layout
          transition={{ duration: 0.3, ease: MOTION_EASE }}
          className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? Sparkles;
            const isWide =
              selectedId === "all" && service.id === "cinematography";

            return (
              <FadeIn
                key={service.id}
                delay={index * 0.04}
                className={cn("h-full", isWide && "lg:col-span-2")}
              >
                <HoverCardLift className="h-full">
                  <Card className="group flex h-full flex-col overflow-hidden border-primary/20 bg-card shadow-xs transition-colors hover:border-primary/55">
                    {/* Visual Banner Header */}
                    <div className="relative h-32 w-full overflow-hidden border-b border-primary/15 bg-black sm:h-36">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 768px) 92vw, 420px"
                        className="object-cover object-center opacity-75 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-85"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/25" />

                      <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between sm:top-4 sm:right-4 sm:left-4">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#d4af37]/50 bg-black/75 text-[#f3d478] backdrop-blur-md sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4" />
                        </span>
                        <Badge className="border-[#d4af37]/40 bg-black/75 font-mono text-[10px] text-[#f3d478] backdrop-blur-md sm:text-[11px]">
                          SERVICE {service.code}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader className="pb-3">
                      <CardTitle className="font-[family-name:var(--font-syne)] text-lg font-bold text-foreground sm:text-xl">
                        {service.title}
                      </CardTitle>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {service.subtitle}
                      </p>
                    </CardHeader>

                    <CardContent className="flex-1 pt-0">
                      <ul
                        className={cn(
                          "grid gap-2",
                          isWide ? "sm:grid-cols-2" : "grid-cols-1"
                        )}
                      >
                        {service.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-foreground/85 sm:text-[13px]"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </HoverCardLift>
              </FadeIn>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
