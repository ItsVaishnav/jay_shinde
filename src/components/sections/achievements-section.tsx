import { Award, Briefcase, CheckCircle2, Trophy } from "lucide-react";
import {
  AnimatedCounter,
  FadeIn,
  HoverCardLift,
  ScrollTimelineRail,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import {
  ACHIEVEMENTS_COUNTERS,
  ACHIEVEMENT_BADGES,
  EXPERIENCE_TIMELINE,
} from "@/data/portfolio-data";

export function AchievementsAndExperienceSection() {
  return (
    <section className="border-y border-primary/15 bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 5. MY ACHIEVEMENTS */}
        <FadeIn>
          <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
            04 // My Achievements
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Proven Reach &amp;{" "}
            <span className="text-gold-gradient">Creative Milestones</span>
          </h2>
        </FadeIn>

        <StaggerContainer className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS_COUNTERS.map((stat) => (
            <StaggerItem key={stat.label}>
              <HoverCardLift className="h-full">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-primary/25 bg-card p-6 shadow-xs">
                  <div>
                    <div className="font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight sm:text-5xl">
                      <span className="text-gold-gradient">
                        <AnimatedCounter
                          target={stat.value ?? 0}
                          suffix={stat.suffix}
                        />
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      {stat.label}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {stat.detail}
                  </p>
                </div>
              </HoverCardLift>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* All 8 Achievement Highlights */}
        <FadeIn delay={0.12} className="mt-8">
          <div className="rounded-2xl border border-primary/20 bg-card/85 p-6 shadow-xs">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
              <Trophy className="h-4 w-4" />
              <span>Key Creative Highlights</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ACHIEVEMENT_BADGES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-primary/15 bg-background/80 px-3.5 py-2.5 text-xs font-medium text-foreground"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* 6. EXPERIENCE & COLLABORATIONS */}
        <div id="experience" className="mt-24 scroll-mt-20">
          <FadeIn>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
              05 // Experience &amp; Collaborations
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Journey Across{" "}
              <span className="text-gold-gradient">
                Production &amp; Brand Growth
              </span>
            </h2>
          </FadeIn>

          <div className="relative mt-12">
            {/* Scroll-Animated Vertical Gold Rail */}
            <ScrollTimelineRail className="absolute top-2 bottom-2 left-4 w-[2px] md:left-1/2 md:-translate-x-1/2" />

            <div className="space-y-8">
              {EXPERIENCE_TIMELINE.map((item, index) => {
                const isLeft = index % 2 === 0;
                const isAmbassador = item.role === "Brand Ambassador";

                return (
                  <FadeIn
                    key={item.role}
                    delay={index * 0.04}
                    direction={isLeft ? "right" : "left"}
                    distance={18}
                  >
                    <div className="relative grid items-center gap-4 pl-12 md:grid-cols-2 md:gap-10 md:pl-0">
                      {/* Timeline Node */}
                      <span className="absolute top-6 left-4 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background shadow-[0_0_12px_rgba(181,137,27,0.55)] md:left-1/2">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      </span>

                      <div
                        className={
                          isLeft
                            ? "md:pr-8 md:text-right"
                            : "md:col-start-2 md:pl-8"
                        }
                      >
                        <div className="rounded-2xl border border-primary/20 bg-card p-5 shadow-xs transition-colors hover:border-primary/50">
                          <div
                            className={`flex flex-wrap items-center gap-2 ${
                              isLeft ? "md:justify-end" : ""
                            }`}
                          >
                            <Badge className="border-primary/35 bg-primary/10 font-mono text-[11px] text-primary">
                              {isAmbassador ? (
                                <Award className="mr-1 h-3 w-3" />
                              ) : (
                                <Briefcase className="mr-1 h-3 w-3" />
                              )}
                              {item.highlight}
                            </Badge>
                          </div>
                          <h3 className="mt-2.5 text-lg font-semibold text-foreground">
                            {item.role}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
