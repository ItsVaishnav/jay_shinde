"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe Light / Dark theme toggle defaulting to Light mode.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted ? resolvedTheme === "dark" : false;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="relative h-9 w-9 rounded-full border border-primary/30 bg-card/80 text-foreground shadow-xs backdrop-blur-sm transition-colors hover:border-primary/60 hover:bg-accent"
          />
        }
      >
        <Sun className="h-4 w-4 scale-100 rotate-0 text-primary transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
        <Moon className="absolute h-4 w-4 scale-0 rotate-90 text-primary transition-transform duration-300 dark:scale-100 dark:rotate-0" />
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <span>{isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
      </TooltipContent>
    </Tooltip>
  );
}
