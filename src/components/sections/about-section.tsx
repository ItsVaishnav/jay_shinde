import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import {
  FadeIn,
  ParallaxFrame,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { ABOUT_PARAGRAPHS, CREATOR_PROFILE } from "@/data/portfolio-data";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Photo Mosaic with Scroll Parallax */}
        <div className="lg:col-span-5">
          <ParallaxFrame offset={22}>
            <StaggerContainer className="grid grid-cols-2 gap-3.5">
              <StaggerItem className="col-span-2">
                <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-primary/25 bg-card shadow-sm">
                  <Image
                    src={CREATOR_PROFILE.photos.mountainClouds}
                    alt="Jay Shinde above the clouds — outdoor cinematography"
                    fill
                    sizes="(max-width: 1024px) 92vw, 450px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <Badge className="border-[#d4af37]/40 bg-black/70 font-mono text-[10px] text-[#f3d478] backdrop-blur-md">
                      OUTDOOR CINEMATOGRAPHY
                    </Badge>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-primary/25 bg-card shadow-sm">
                  <Image
                    src={CREATOR_PROFILE.photos.candidPortrait}
                    alt="Jay Shinde portrait"
                    fill
                    sizes="(max-width: 1024px) 45vw, 220px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>
              </StaggerItem>

              <StaggerItem>
                <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-primary/25 bg-card shadow-sm">
                  <Image
                    src={CREATOR_PROFILE.photos.streetAction}
                    alt="Jay Shinde urban fashion frame"
                    fill
                    sizes="(max-width: 1024px) 45vw, 220px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>
              </StaggerItem>
            </StaggerContainer>
          </ParallaxFrame>
        </div>

        {/* Right: Narrative */}
        <div className="lg:col-span-7">
          <FadeIn>
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
              01 // About Me
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Creativity Backed by{" "}
              <span className="text-gold-gradient">Production &amp; Strategy</span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-primary/25 bg-card p-5 shadow-xs">
                <div className="flex items-center gap-2.5 text-primary">
                  <Sparkles className="h-4 w-4" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Complete Production Mindset
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Not just editing — handling ideation, shoot direction,
                  cinematography, color grading, sound design, and graphics.
                </p>
              </div>

              <div className="rounded-2xl border border-primary/25 bg-card p-5 shadow-xs">
                <div className="flex items-center gap-2.5 text-primary">
                  <GraduationCap className="h-4 w-4" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Pursuing MBA
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Merging visual craft with marketing strategy and business
                  fundamentals to build high-converting brand campaigns.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
