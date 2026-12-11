import { Mail, MessageCircle } from "lucide-react";
import { FacebookIcon, InstagramIcon } from "@/components/ui/brand-icons";
import { CREATOR_PROFILE } from "@/data/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-surface py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-[family-name:var(--font-syne)] text-xl font-extrabold tracking-[0.14em] text-gold-gradient sm:text-2xl">
              {CREATOR_PROFILE.name}
            </h2>
            <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
              {CREATOR_PROFILE.roleTitle}
            </p>
            <p className="mt-2 font-medium text-primary italic">
              &ldquo;{CREATOR_PROFILE.footerTagline}&rdquo;
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={CREATOR_PROFILE.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={CREATOR_PROFILE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={CREATOR_PROFILE.contact.emailUrl}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={CREATOR_PROFILE.contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/30 bg-card text-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>&copy; 2026 Jay Shinde. All Rights Reserved.</p>
          <p className="font-mono text-[11px] text-primary">
            WhatsApp: {CREATOR_PROFILE.contact.whatsappDisplay} ·{" "}
            {CREATOR_PROFILE.contact.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
