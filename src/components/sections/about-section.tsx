import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import {
  FadeIn,
  ParallaxFrame,
  ScrollSectionHeader,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { ABOUT_PARAGRAPHS, CREATOR_PROFILE } from "@/data/portfolio-data";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Editorial Photo Mosaic with Scroll Parallax */}
        <div className="order-2 lg:order-1 lg:col-span-5">
          <ParallaxFrame offset={18}>
            <StaggerContainer className="grid grid-cols-2 gap-3 sm:gap-3.5">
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
                  <div className="absolute bottom-3 left-3.5 flex items-center gap-2 sm:left-4">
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
        <div className="order-1 lg:order-2 lg:col-span-7">
          <ScrollSectionHeader
            eyebrow="01 // About Me"
            title={
              <>
                Creativity Backed by{" "}
                <span className="text-gold-gradient">
                  Production &amp; Strategy
                </span>
              </>
            }
          />

          <FadeIn delay={0.08}>
            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:space-y-4 sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.16}>
            <div className="mt-7 grid gap-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              <div className="rounded-2xl border border-primary/25 bg-card p-4 shadow-xs sm:p-5">
                <div className="flex items-center gap-2.5 text-primary">
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <h3 className="text-sm font-semibold text-foreground">
                    Complete Production + Web
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Handling ideation, shoot direction, cinematography, color
                  grading, graphics, plus portfolio &amp; business websites.
                </p>
              </div>

              <div className="rounded-2xl border border-primary/25 bg-card p-4 shadow-xs sm:p-5">
                <div className="flex items-center gap-2.5 text-primary">
                  <GraduationCap className="h-4 w-4 shrink-0" />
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
