"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/app-providers";
import { cn } from "@/lib/utils";

/** Quintic-out easing curve for crisp, natural UI deceleration. */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeInProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
  once?: boolean;
}

const getDirectionOffset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    case "none":
    default:
      return {};
  }
};

/**
 * Viewport-triggered entrance reveal with GPU-composited transforms.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 24,
  once = true,
  ...props
}: FadeInProps) {
  const offset = getDirectionOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.14 }}
      transition={{
        duration,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface ScrollSectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * Scroll-triggered section header with rising reveal and animated gold underline rule.
 */
export function ScrollSectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: ScrollSectionHeaderProps) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: MOTION_EASE }}
      className={cn(centered && "mx-auto text-center", className)}
    >
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.15, ease: MOTION_EASE }}
        className={cn(
          "mt-3 h-[2px] w-20 origin-left rounded-full bg-gradient-to-r from-primary via-primary/70 to-transparent",
          centered && "mx-auto origin-center"
        )}
      />
      {subtitle && (
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface ScrollScaleRevealProps {
  children: ReactNode;
  className?: string;
}

/**
 * Continuous scroll-scrubbed scale & opacity entrance for high-impact spotlight blocks.
 */
export function ScrollScaleReveal({
  children,
  className,
}: ScrollScaleRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 42%"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.65, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scale, opacity }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface StaggerContainerProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (custom: { staggerDelay: number; delayChildren: number }) => ({
    transition: {
      staggerChildren: custom.staggerDelay,
      delayChildren: custom.delayChildren,
    },
  }),
};

/**
 * Coordinates staggered entrance animations across child StaggerItem elements.
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.07,
  delayChildren = 0.04,
  once = true,
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      variants={containerVariants}
      custom={{ staggerDelay, delayChildren }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      ease: MOTION_EASE,
    },
  },
};

export function StaggerItem({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={itemVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

/**
 * Tactile hover + mobile tap lift for interactive cards and surfaces.
 */
export function HoverCardLift({
  children,
  className,
  ...props
}: HTMLMotionProps<"div">) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.24, ease: MOTION_EASE }}
      className={cn("will-change-transform", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

/**
 * Scroll-linked vertical parallax wrapper for photography and visual frames.
 */
export function ParallaxFrame({
  children,
  offset = 28,
  className,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div style={{ y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Continuous infinite gold marquee strip with scroll-reactive direction.
 */
export function ScrollMarqueeStrip({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-primary/20 bg-surface py-3.5",
        className
      )}
    >
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-6 whitespace-nowrap will-change-transform"
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-6">
            <span className="font-[family-name:var(--font-syne)] text-xs font-bold tracking-[0.2em] text-foreground/85 uppercase sm:text-sm">
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked vertical progress rail used inside the Experience timeline.
 */
export function ScrollTimelineRail({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 78%", "end 68%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      <div className="h-full w-full bg-primary/15" />
      <motion.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-primary via-primary to-primary/40"
      />
    </div>
  );
}

/**
 * Top hairline scroll progress indicator synced with page scroll.
 */
export function ScrollProgressBar({ className }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-primary via-primary/70 to-primary/40",
        className
      )}
    />
  );
}

/**
 * Floating Lenis-powered Back to Top button that appears after scrolling down.
 */
export function ScrollToTopButton() {
  const { scrollTo } = useSmoothScroll();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setVisible(latest > 480);
    });
  }, [scrollY]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => scrollTo(0)}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.22, ease: MOTION_EASE }}
          className="fixed right-4 bottom-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-primary/40 bg-card/90 text-primary shadow-lg backdrop-blur-md transition-colors hover:bg-primary hover:text-primary-foreground sm:right-6 sm:bottom-6"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

/**
 * Counts up smoothly from 0 to `target` when scrolled into view.
 */
export function AnimatedCounter({
  target,
  suffix = "",
  duration = 1.6,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    const el = ref.current;
    if (!isInView || !el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: MOTION_EASE,
      onUpdate: (latest) => {
        el.textContent = `${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, target, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {target}
      {suffix}
    </span>
  );
}
