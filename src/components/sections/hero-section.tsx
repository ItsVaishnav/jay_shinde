"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clapperboard,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { InstagramIcon } from "@/components/ui/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import {
  FadeIn,
  MOTION_EASE,
  ParallaxFrame,
} from "@/components/motion/motion-primitives";
import { CREATOR_PROFILE } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-primary/15 pt-12 pb-20 sm:pt-20 sm:pb-28">
      {/* Optional Hero Video Background (renders automatically if heroVideoUrl is provided) */}
      {CREATOR_PROFILE.heroVideoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover opacity-15 dark:opacity-20"
        >
          <source src={CREATOR_PROFILE.heroVideoUrl} type="video/mp4" />
        </video>
      ) : null}

      {/* Atmospheric Warm Gold & Editorial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.35, 0.5, 0.35],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-36 left-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.2)_0%,transparent_70%)] blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.05, 0.96, 1.05],
            opacity: [0.22, 0.35, 0.22],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 -bottom-40 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(181,137,27,0.16)_0%,transparent_70%)] blur-3xl"
        />
        <div className="cinema-grain absolute inset-0 opacity-45" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7">
          <FadeIn delay={0.04} direction="down" distance={12}>
            <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
              <span className="font-mono text-[11px] font-medium tracking-wider text-primary uppercase">
                {CREATOR_PROFILE.positioning}
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1 className="font-[family-name:var(--font-syne)] text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              <span className="text-gold-gradient">{CREATOR_PROFILE.name}</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="mt-4 text-sm font-semibold tracking-wide text-primary sm:text-base">
              {CREATOR_PROFILE.roleTitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.22}>
            <p className="mt-5 border-l-2 border-primary/70 pl-4 text-lg font-medium text-foreground italic sm:text-xl">
              &ldquo;{CREATOR_PROFILE.tagline}&rdquo;
            </p>
          </FadeIn>

          <FadeIn delay={0.28}>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {CREATOR_PROFILE.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>

          <FadeIn
            delay={0.34}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#f0d170] via-[#d4af37] to-[#b89021] px-7 text-sm font-semibold text-black shadow-[0_10px_30px_-8px_rgba(181,137,27,0.55)] transition-all hover:scale-[1.02] hover:brightness-105"
              )}
            >
              <Play className="h-4 w-4 fill-black" />
              <span>View My Work</span>
            </a>

            <a
              href="#contact"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "inline-flex h-12 items-center gap-2 rounded-full border-primary/40 bg-card/80 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
              )}
            >
              <span>Let&apos;s Collaborate</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </FadeIn>

          {/* Trust Micro-Bar */}
          <FadeIn delay={0.4}>
            <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-primary/15 pt-6">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Users className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    18K+ Followers
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Instagram Audience
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                  <Clapperboard className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-foreground">6+ Years</p>
                  <p className="text-xs text-muted-foreground">
                    Editing &amp; Visual Craft
                  </p>
                </div>
              </div>

              <a
                href={CREATOR_PROFILE.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-card px-3.5 py-2 text-xs font-medium text-foreground shadow-xs transition-colors hover:border-primary hover:text-primary"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-primary" />
                <span>{CREATOR_PROFILE.handle}</span>
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Cinematic Viewfinder Portrait Showcase with Scroll Parallax */}
        <div className="lg:col-span-5">
          <FadeIn delay={0.18} direction="left" distance={24}>
            <ParallaxFrame offset={18}>
              <div className="relative mx-auto max-w-md">
                {/* Outer Gold Halo */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primary/35 via-primary/10 to-transparent blur-xl"
                />

                {/* Main Camera Viewfinder Frame */}
                <div className="relative overflow-hidden rounded-3xl border border-primary/35 bg-card p-2.5 shadow-xl">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black">
                    <Image
                      src={CREATOR_PROFILE.photos.heroLounge}
                      alt="Jay Shinde — Creative Digital Creator & Cinematographer"
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, 420px"
                      className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />

                    {/* Cinematic Vignette */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                    {/* Viewfinder Corner Reticles */}
                    <span className="pointer-events-none absolute top-4 left-4 h-5 w-5 border-t-2 border-l-2 border-[#e5c158]/85" />
                    <span className="pointer-events-none absolute top-4 right-4 h-5 w-5 border-t-2 border-r-2 border-[#e5c158]/85" />
                    <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b-2 border-l-2 border-[#e5c158]/85" />
                    <span className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b-2 border-r-2 border-[#e5c158]/85" />

                    {/* Top HUD */}
                    <div className="absolute top-5 right-6 left-6 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-md">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                        REC · 4K 60FPS
                      </span>
                      <Badge className="border-[#d4af37]/40 bg-black/65 font-mono text-[10px] text-[#f3d478] backdrop-blur-md">
                        CREATOR STUDIO
                      </Badge>
                    </div>

                    {/* Bottom Caption Bar */}
                    <div className="absolute right-5 bottom-5 left-5">
                      <p className="font-mono text-[11px] tracking-widest text-[#f3d478] uppercase">
                        Cinema · Reels · Brand Growth
                      </p>
                      <p className="mt-1 text-base font-semibold text-white">
                        End-to-End Video Production &amp; Digital Promotions
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Secondary Mountain Shot Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6, ease: MOTION_EASE }}
                  className="mt-4 flex items-center gap-3 rounded-2xl border border-primary/30 bg-card/95 p-3 shadow-lg backdrop-blur-md sm:absolute sm:-bottom-6 sm:-left-8 sm:mt-0 sm:max-w-[265px]"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-primary/30">
                    <Image
                      src={CREATOR_PROFILE.photos.mountainClouds}
                      alt="Jay Shinde outdoor cinematography shoot"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-semibold text-primary">
                      <Sparkles className="h-3 w-3" />
                      <span>MBA + Creative Edge</span>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      Combining visual storytelling with brand strategy.
                    </p>
                  </div>
                </motion.div>
              </div>
            </ParallaxFrame>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
