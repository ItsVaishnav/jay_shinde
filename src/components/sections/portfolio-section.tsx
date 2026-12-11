"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Film, Play, Sparkles, Video } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FadeIn,
  HoverCardLift,
  MOTION_EASE,
  ScrollSectionHeader,
} from "@/components/motion/motion-primitives";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );

  const filteredItems =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter(
          (item) =>
            item.category === activeCategory ||
            item.tags.includes(activeCategory)
        );

  return (
    <section
      id="portfolio"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <ScrollSectionHeader
          eyebrow="06 // My Portfolio"
          title={
            <>
              Selected Reels, Shoots &amp;{" "}
              <span className="text-gold-gradient">Campaign &amp; Web Slots</span>
            </>
          }
          subtitle="Filter across video, design, and website solutions. Each slot includes thumbnail, category, video preview, and project modal ready for your actual media."
          className="max-w-2xl"
        />

        <FadeIn delay={0.08}>
          <Badge
            variant="outline"
            className="w-fit border-primary/35 bg-primary/10 px-3.5 py-1.5 font-mono text-[11px] text-primary"
          >
            Editable Slots · src/data/portfolio-data.ts
          </Badge>
        </FadeIn>
      </div>

      {/* Category Filter Pills (Mobile horizontal snap-scroll, desktop wrap) */}
      <FadeIn delay={0.08} className="mt-7 sm:mt-8">
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "min-h-[38px] shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all",
                  isActive
                    ? "border-primary bg-gradient-to-r from-[#f0d170] to-[#d4af37] font-semibold text-black shadow-xs"
                    : "border-primary/20 bg-card text-muted-foreground hover:border-primary/55 hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Portfolio Grid */}
      <motion.div
        layout
        className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.03,
                ease: MOTION_EASE,
              }}
              className="h-full"
            >
              <HoverCardLift className="h-full">
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-xs transition-colors hover:border-primary/60">
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/25" />

                    {/* Top Badges */}
                    <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                      <Badge className="border-[#d4af37]/40 bg-black/75 text-[11px] text-[#f3d478] backdrop-blur-md">
                        {item.category}
                      </Badge>
                      <span className="rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                        {item.aspectRatio}
                      </span>
                    </div>

                    {/* Center Video Preview Trigger */}
                    <button
                      type="button"
                      onClick={() => setSelectedProject(item)}
                      aria-label={`Preview project ${item.title}`}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/70 bg-black/70 text-[#f3d478] shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#d4af37] group-hover:text-black sm:h-13 sm:w-13">
                        <Play className="ml-0.5 h-5 w-5 fill-current" />
                      </span>
                    </button>

                    {item.isPlaceholder && (
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5 text-[#f3d478]" />
                        Project Media Placeholder
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="font-[family-name:var(--font-syne)] text-base font-bold text-foreground sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-4 sm:mt-5">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedProject(item)}
                        className="min-h-[36px] rounded-full border-primary/35 bg-primary/5 text-xs text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <Video className="mr-1.5 h-3.5 w-3.5" />
                        Video Preview
                      </Button>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(item)}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-primary"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </HoverCardLift>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length === 0 && (
        <div className="mt-10 rounded-2xl border border-primary/20 bg-card p-10 text-center">
          <Film className="mx-auto h-8 w-8 text-primary/70" />
          <p className="mt-3 text-sm text-muted-foreground">
            No project slots mapped to &ldquo;{activeCategory}&rdquo; yet — add
            your project under{" "}
            <code className="font-mono text-primary">PORTFOLIO_ITEMS</code>.
          </p>
        </div>
      )}

      {/* Interactive Video Preview / View Project Modal */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-w-[calc(100%-1.5rem)] border-primary/35 bg-card p-4 text-foreground sm:max-w-2xl sm:p-6">
          {selectedProject && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-primary/40 bg-primary/15 font-mono text-[11px] text-primary">
                    {selectedProject.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-primary/25 font-mono text-[11px] text-muted-foreground"
                  >
                    {selectedProject.aspectRatio}
                  </Badge>
                </div>
                <DialogTitle className="mt-2 font-[family-name:var(--font-syne)] text-lg font-bold text-foreground sm:text-2xl">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground sm:text-sm">
                  {selectedProject.shortDescription}
                </DialogDescription>
              </DialogHeader>

              {/* Video Player or Placeholder Stage */}
              <div className="relative mt-2 aspect-video w-full overflow-hidden rounded-xl border border-primary/30 bg-black">
                {selectedProject.videoUrl ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-contain"
                    src={selectedProject.videoUrl}
                  />
                ) : (
                  <>
                    <Image
                      src={selectedProject.thumbnail}
                      alt={selectedProject.title}
                      fill
                      className="object-cover opacity-50"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 p-4 text-center backdrop-blur-[2px] sm:p-6">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d4af37]/60 bg-black/70 text-[#f3d478] sm:h-14 sm:w-14">
                        <Film className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <p className="mt-3 text-sm font-semibold text-white">
                        Video / Project Preview Placeholder
                      </p>
                      <p className="mt-1 max-w-md text-xs text-zinc-200">
                        Add your MP4 path to{" "}
                        <code className="font-mono text-[#f3d478]">
                          videoUrl
                        </code>{" "}
                        in{" "}
                        <code className="font-mono text-[#f3d478]">
                          src/data/portfolio-data.ts
                        </code>{" "}
                        to play your reel or demo here.
                      </p>
                    </div>
                  </>
                )}
              </div>

              <div className="mt-2 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.deliverables.map((del) => (
                    <Badge
                      key={del}
                      variant="secondary"
                      className="border border-primary/20 bg-secondary text-xs text-secondary-foreground"
                    >
                      {del}
                    </Badge>
                  ))}
                </div>

                <a
                  href="#contact"
                  onClick={() => setSelectedProject(null)}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "w-full justify-center rounded-full bg-gradient-to-r from-[#f0d170] to-[#d4af37] px-5 font-semibold text-black sm:w-auto"
                  )}
                >
                  Book Similar Project
                </a>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
