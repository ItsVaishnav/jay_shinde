"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, MousePointerClick, Sparkles, Wind } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MOTION_EASE } from "@/components/motion/motion-primitives";

const TABS = [
  {
    id: "primitives",
    label: "shadcn/ui",
    icon: Sparkles,
    title: "Accessible, Composable Primitives",
    description:
      "Radix-backed components styled with Tailwind v4 CSS variables and CVA variants. Zero lock-in, full ownership inside src/components/ui.",
    code: `<Button variant="default" size="lg">\n  Get Started\n</Button>`,
    metric: "100% Owned",
  },
  {
    id: "motion",
    label: "Framer Motion",
    icon: MousePointerClick,
    title: "Shared Layout & Viewport Choreography",
    description:
      "GPU-composited transforms with quintic-out easing, coordinated stagger containers, and automatic prefers-reduced-motion support.",
    code: `<FadeIn direction="up" delay={0.1}>\n  <FeatureCard />\n</FadeIn>`,
    metric: "60fps Spring",
  },
  {
    id: "scroll",
    label: "Lenis Scroll",
    icon: Wind,
    title: "Silky-Smooth Inertial Scrolling",
    description:
      "Frame-synced Lenis instance in AppProviders with automatic cleanup and native reduced-motion fallback.",
    code: `new Lenis({\n  lerp: 0.085,\n  smoothWheel: true,\n})`,
    metric: "RAF Synced",
  },
  {
    id: "types",
    label: "TypeScript",
    icon: Code2,
    title: "Strict End-to-End Type Safety",
    description:
      "Next.js 16 typed routes, LayoutProps helpers, and strict component contracts out of the box.",
    code: `export default function RootLayout({\n  children,\n}: LayoutProps<"/">)`,
    metric: "Strict Mode",
  },
] as const;

export function MotionPlayground() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>(
    TABS[0].id
  );
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const ActiveIcon = activeTab.icon;

  return (
    <Card className="overflow-hidden border-border/60 bg-card/70 backdrop-blur-sm">
      <CardContent className="p-6 sm:p-8">
        <div
          role="tablist"
          aria-label="Frontend stack layers"
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-border/60 bg-muted/50 p-1.5"
        >
          {TABS.map((tab) => {
            const isActive = tab.id === activeId;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(tab.id)}
                className="relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm"
              >
                {isActive && (
                  <motion.span
                    layoutId="playground-active-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-background shadow-xs ring-1 ring-border/70"
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-2 ${
                    isActive ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 min-h-[190px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              className="grid gap-6 md:grid-cols-5 md:items-center"
            >
              <div className="space-y-3 md:col-span-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <ActiveIcon className="h-4 w-4" />
                  </span>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {activeTab.metric}
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">
                  {activeTab.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {activeTab.description}
                </p>
              </div>

              <div className="md:col-span-2">
                <pre className="overflow-x-auto rounded-xl border border-border/70 bg-muted/60 p-4 font-mono text-xs leading-relaxed text-foreground">
                  <code>{activeTab.code}</code>
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
