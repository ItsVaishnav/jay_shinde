import {
  AudioLines,
  Camera,
  ClipboardList,
  Clapperboard,
  Film,
  Lightbulb,
  Palette,
  Send,
  type LucideIcon,
} from "lucide-react";
import {
  FadeIn,
  HoverCardLift,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import { PRODUCTION_PROCESS } from "@/data/portfolio-data";

const STEP_ICONS: readonly LucideIcon[] = [
  Lightbulb,
  ClipboardList,
  Camera,
  Clapperboard,
  Film,
  Palette,
  AudioLines,
  Send,
];

export function ProcessSection() {
  return (
    <section
      id="process"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <FadeIn className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
          03 // Complete Video Production Process
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
          FROM IDEA TO{" "}
          <span className="text-gold-gradient">FINAL PRODUCTION</span>
        </h2>
      </FadeIn>

      <StaggerContainer className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PRODUCTION_PROCESS.map((item, idx) => {
          const Icon = STEP_ICONS[idx] ?? Lightbulb;
          return (
            <StaggerItem key={item.step}>
              <HoverCardLift className="h-full">
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-primary/20 bg-card p-6 shadow-xs transition-colors hover:border-primary/55">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-primary/40">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="mt-5 text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 h-[2px] w-12 rounded-full bg-gradient-to-r from-primary/80 to-transparent" />
                </div>
              </HoverCardLift>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Highlight Quote */}
      <FadeIn delay={0.15} className="mt-12">
        <div className="relative overflow-hidden rounded-2xl border border-primary/35 bg-gradient-to-r from-primary/15 via-card to-primary/10 px-6 py-7 text-center shadow-xs sm:px-10">
          <p className="mx-auto max-w-3xl text-base font-medium text-foreground sm:text-lg">
            &ldquo;I handle the complete creative process, from concept
            development and professional video shooting to cinematic editing and
            final delivery.&rdquo;
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
