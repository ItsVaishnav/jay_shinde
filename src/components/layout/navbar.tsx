"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Film, Menu, X } from "lucide-react";
import { useSmoothScroll } from "@/components/providers/app-providers";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { CREATOR_PROFILE } from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-primary/15 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => {
            setMobileOpen(false);
            scrollTo(0);
          }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/35 bg-primary/10 text-primary shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Film className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-syne)] text-sm font-bold tracking-[0.14em] text-foreground sm:text-base">
              {CREATOR_PROFILE.name}
            </span>
            <span className="font-mono text-[10px] tracking-widest text-primary uppercase">
              {CREATOR_PROFILE.handle}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />

          <a
            href="#contact"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e8c660] via-[#d4af37] to-[#b89021] px-4 font-semibold text-black shadow-sm transition-all hover:brightness-105 sm:inline-flex"
            )}
          >
            <span>Let&apos;s Collaborate</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/25 bg-card text-foreground transition-colors hover:border-primary/60 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-primary/15 bg-background/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants({ size: "default" }),
                  "mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#e8c660] via-[#d4af37] to-[#b89021] font-semibold text-black"
                )}
              >
                <span>Let&apos;s Collaborate</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
