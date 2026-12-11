import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Layers,
  Palette,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import {
  FadeIn,
  HoverCardLift,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import { MotionPlayground } from "@/components/sections/motion-playground";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const ARCHITECTURE_PILLARS = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    badge: "RSC + Turbopack",
    description:
      "Server-first rendering, typed layouts, and fast incremental compilation ready for production scale.",
  },
  {
    icon: Cpu,
    title: "Strict TypeScript",
    badge: "Type-Safe",
    description:
      "Clean component contracts, typed route props, and zero-any utility helpers across the codebase.",
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4",
    badge: "OKLCH Tokens",
    description:
      "Modern CSS-first @theme configuration with semantic light and dark tokens and zero runtime overhead.",
  },
  {
    icon: Layers,
    title: "shadcn/ui Primitives",
    badge: "Accessible",
    description:
      "Pre-configured Button, Card, Badge, Separator, and Tooltip components with full keyboard and ARIA support.",
  },
  {
    icon: Sparkles,
    title: "Framer Motion",
    badge: "60fps Springs",
    description:
      "Reusable FadeIn, StaggerContainer, HoverCardLift, and ScrollProgressBar primitives with reduced-motion support.",
  },
  {
    icon: Wind,
    title: "Lenis Smooth Scroll",
    badge: "Inertial",
    description:
      "Silky wheel and touch interpolation synced with requestAnimationFrame and clean lifecycle teardown.",
  },
] as const;

const SYSTEM_PRINCIPLES = [
  "Respects prefers-reduced-motion across both Lenis and Framer Motion.",
  "GPU-composited transform and opacity animations to avoid layout thrashing.",
  "Hydration-safe dark/light theme switching via next-themes.",
  "Modular src/components/{layout,motion,providers,sections,ui} structure.",
] as const;

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      {/* Ambient background grid & subtle radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border)/0.25)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.25)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,#000_65%,transparent_100%)]"
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <FadeIn delay={0.05} direction="down" distance={14}>
              <Badge
                variant="outline"
                className="mb-6 rounded-full border-border/80 bg-card/60 px-3.5 py-1 text-xs font-medium backdrop-blur-sm"
              >
                Next.js 16 · TypeScript · Tailwind v4 · shadcn/ui · Motion ·
                Lenis
              </Badge>
            </FadeIn>

            <FadeIn delay={0.12}>
              <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl sm:leading-[1.08]">
                A high-craft frontend foundation built for speed and motion.
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                Engineered with accessible shadcn/ui primitives, GPU-accelerated
                Framer Motion choreography, and inertial Lenis smooth scrolling.
                Ready for your product UI from day one.
              </p>
            </FadeIn>

            <FadeIn
              delay={0.28}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href="#motion"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "inline-flex items-center gap-2 rounded-full px-6"
                )}
              >
                <span>Interactive Playground</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#architecture"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full px-6"
                )}
              >
                Inspect Architecture
              </a>
            </FadeIn>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Separator className="opacity-60" />
        </div>

        {/* Architecture Bento Grid */}
        <section
          id="architecture"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
        >
          <FadeIn className="mb-12 max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
              01 / Stack Architecture
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Every layer wired cleanly.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Opinionated defaults that stay out of your way while giving you
              production ergonomics out of the box.
            </p>
          </FadeIn>

          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHITECTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title}>
                  <HoverCardLift className="h-full">
                    <Card className="h-full border-border/60 bg-card/70 backdrop-blur-sm transition-colors hover:border-border">
                      <CardHeader className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/70 bg-background shadow-xs">
                            <Icon className="h-4 w-4 text-primary" />
                          </span>
                          <Badge
                            variant="secondary"
                            className="font-mono text-[11px]"
                          >
                            {pillar.badge}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">
                          {pillar.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-sm leading-relaxed">
                          {pillar.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </HoverCardLift>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </section>

        {/* Interactive Motion Playground */}
        <section
          id="motion"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
        >
          <FadeIn className="mb-8 max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
              02 / Live Interaction
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Fluid state &amp; layout transitions.
            </h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <MotionPlayground />
          </FadeIn>
        </section>

        {/* System Principles */}
        <section
          id="system"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
        >
          <FadeIn>
            <Card className="border-border/60 bg-card/60 backdrop-blur-sm">
              <CardContent className="grid gap-8 p-6 sm:p-10 md:grid-cols-2 md:items-center">
                <div className="space-y-3">
                  <p className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    03 / Engineering Standards
                  </p>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    Built with senior frontend discipline.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Clean separation between Server Components and client
                    interactive islands, accessible focus states, and
                    consistent spacing rhythm.
                  </p>
                </div>

                <ul className="space-y-3">
                  {SYSTEM_PRINCIPLES.map((principle) => (
                    <li
                      key={principle}
                      className="flex items-start gap-3 text-sm text-foreground/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{principle}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </FadeIn>
        </section>
      </main>

      <footer className="border-t border-border/50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <p>StudioKit Frontend Starter · Next.js + TypeScript + Tailwind v4</p>
          <p className="font-mono">
            src/app/page.tsx · Ready to build
          </p>
        </div>
      </footer>
    </div>
  );
}
