"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Clapperboard,
  GraduationCap,
  Handshake,
  Layers,
  Mail,
  MessageCircle,
  Palette,
  Send,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FacebookIcon, InstagramIcon } from "@/components/ui/brand-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  FadeIn,
  HoverCardLift,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/motion-primitives";
import {
  COLLABORATION_SERVICES,
  CREATOR_PROFILE,
  WHY_CHOOSE_ME,
} from "@/data/portfolio-data";
import { cn } from "@/lib/utils";

const WHY_ICONS: readonly LucideIcon[] = [
  Award,
  Camera,
  Video,
  Smartphone,
  Sparkles,
  Clapperboard,
  Palette,
  Store,
  Users,
  Layers,
  GraduationCap,
];

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  service: string;
  details: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  businessName: "",
  service: "",
  details: "",
};

export function CollaborationAndContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(
    null
  );

  const buildWhatsAppInquiryUrl = (data: ContactFormState) => {
    const message = [
      `Hi Jay Shinde, I'd like to discuss a project:`,
      `• Name: ${data.name}`,
      `• Email: ${data.email}`,
      `• Phone: ${data.phone}`,
      data.businessName ? `• Business / Brand: ${data.businessName}` : "",
      `• Service Required: ${data.service || "General Creative Inquiry"}`,
      `• Project Details: ${data.details}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/91${CREATOR_PROFILE.contact.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
  };

  const buildEmailInquiryUrl = (data: ContactFormState) => {
    const subject = `Project Inquiry: ${data.service || "Collaboration"} — ${data.name}`;
    const body = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      `Business / Brand: ${data.businessName || "N/A"}`,
      `Service Required: ${data.service || "General Inquiry"}`,
      ``,
      `Project Details:`,
      data.details,
    ].join("\n");

    return `mailto:${CREATOR_PROFILE.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.details.trim()
    ) {
      setError(
        "Please fill in your name, email, phone number, and project details."
      );
      return;
    }
    setError("");
    setSubmittedData(form);
    setForm(INITIAL_FORM);
  };

  return (
    <>
      {/* 8. WHY CHOOSE ME? */}
      <section className="border-t border-primary/15 bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
              07 // Why Choose Me
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything Your Brand Needs{" "}
              <span className="text-gold-gradient">Under One Roof</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ME.map((reason, idx) => {
              const Icon = WHY_ICONS[idx] ?? Sparkles;
              return (
                <StaggerItem key={reason}>
                  <HoverCardLift className="h-full">
                    <div className="flex h-full items-center gap-4 rounded-2xl border border-primary/20 bg-card p-5 shadow-xs transition-colors hover:border-primary/55">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/35 bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="text-sm font-medium text-foreground">
                        {reason}
                      </p>
                    </div>
                  </HoverCardLift>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 9. BRAND COLLABORATION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-primary/35 bg-gradient-to-br from-[#fbf5e6] via-card to-[#f4ead2] p-8 shadow-sm sm:p-12 lg:p-16 dark:from-[#141109] dark:via-[#0c0c10] dark:to-[#08080b]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.22)_0%,transparent_70%)] blur-2xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 text-xs font-medium text-primary">
                  <Handshake className="h-3.5 w-3.5" />
                  <span>Brand Collaborations &amp; Paid Campaigns</span>
                </div>

                <h2 className="mt-4 font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                  Let&apos;s Build Something{" "}
                  <span className="text-gold-gradient">Amazing Together!</span>
                </h2>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  I collaborate with brands, businesses, clothing stores, shops,
                  startups, and digital platforms to create engaging promotional
                  content, cinematic videos, professional shoots, and effective
                  digital promotions.
                </p>

                <div className="mt-7 flex flex-wrap gap-3.5">
                  <a
                    href={CREATOR_PROFILE.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#f0d170] to-[#d4af37] px-6 font-semibold text-black shadow-sm"
                    )}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp Now</span>
                  </a>

                  <a
                    href="#contact"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "inline-flex items-center gap-2 rounded-full border-primary/40 bg-card/80 px-6 text-foreground hover:border-primary hover:text-primary"
                    )}
                  >
                    <span>Send Project Brief</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="mb-3 font-mono text-xs font-medium tracking-wider text-primary uppercase">
                  Services Available For
                </p>
                <div className="flex flex-wrap gap-2">
                  {COLLABORATION_SERVICES.map((service) => (
                    <Badge
                      key={service}
                      variant="outline"
                      className="rounded-full border-primary/30 bg-card/80 px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {service}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* 10. CONTACT ME */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-primary/15 bg-surface py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.2em] text-primary uppercase">
              08 // Contact Me
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Start a Project or{" "}
              <span className="text-gold-gradient">Book a Shoot</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Share your requirements below or connect directly on WhatsApp,
              Instagram, Facebook, or Email.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left: Direct Contact Channels */}
            <div className="space-y-4 lg:col-span-5">
              <FadeIn>
                <a
                  href={CREATOR_PROFILE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-primary/30 bg-card p-5 shadow-xs transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-primary uppercase">
                        WhatsApp
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-foreground">
                        {CREATOR_PROFILE.contact.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              </FadeIn>

              <FadeIn delay={0.05}>
                <a
                  href={CREATOR_PROFILE.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-primary/25 bg-card p-5 shadow-xs transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary">
                      <InstagramIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-primary uppercase">
                        Instagram · 18K+ Followers
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-foreground">
                        {CREATOR_PROFILE.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              </FadeIn>

              <FadeIn delay={0.1}>
                <a
                  href={CREATOR_PROFILE.contact.emailUrl}
                  className="group flex items-center justify-between rounded-2xl border border-primary/25 bg-card p-5 shadow-xs transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-primary uppercase">
                        Email
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-foreground">
                        {CREATOR_PROFILE.contact.email}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              </FadeIn>

              <FadeIn delay={0.15}>
                <a
                  href={CREATOR_PROFILE.contact.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-primary/25 bg-card p-5 shadow-xs transition-all hover:border-primary hover:bg-primary/5"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/35 bg-primary/15 text-primary">
                      <FacebookIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono text-xs text-primary uppercase">
                        Facebook
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-foreground">
                        Jay Shinde Official
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </a>
              </FadeIn>
            </div>

            {/* Right: Working Contact Form */}
            <div className="lg:col-span-7">
              <FadeIn delay={0.08}>
                <Card className="border-primary/25 bg-card shadow-xs">
                  <CardContent className="p-6 sm:p-8">
                    {submittedData ? (
                      <div className="space-y-5 py-6 text-center">
                        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                          <CheckCircle2 className="h-7 w-7" />
                        </span>
                        <div>
                          <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-foreground">
                            Inquiry Ready, {submittedData.name}!
                          </h3>
                          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                            Your project brief has been prepared. Send it
                            instantly to Jay via WhatsApp or Email for the
                            fastest response.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3">
                          <a
                            href={buildWhatsAppInquiryUrl(submittedData)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                              buttonVariants({ size: "lg" }),
                              "rounded-full bg-gradient-to-r from-[#f0d170] to-[#d4af37] px-6 font-semibold text-black"
                            )}
                          >
                            <MessageCircle className="mr-2 h-4 w-4" />
                            Send on WhatsApp
                          </a>

                          <a
                            href={buildEmailInquiryUrl(submittedData)}
                            className={cn(
                              buttonVariants({ variant: "outline", size: "lg" }),
                              "rounded-full border-primary/40 px-6 text-foreground hover:border-primary"
                            )}
                          >
                            <Mail className="mr-2 h-4 w-4" />
                            Send via Email
                          </a>
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setSubmittedData(null)}
                          className="text-xs text-muted-foreground hover:text-primary"
                        >
                          Submit another inquiry
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="contact-name">Name *</Label>
                            <Input
                              id="contact-name"
                              required
                              placeholder="Your full name"
                              value={form.name}
                              onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                              }
                              className="h-10 border-primary/25 bg-background/70"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="contact-email">Email *</Label>
                            <Input
                              id="contact-email"
                              type="email"
                              required
                              placeholder="you@brand.com"
                              value={form.email}
                              onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                              }
                              className="h-10 border-primary/25 bg-background/70"
                            />
                          </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="contact-phone">
                              Phone Number *
                            </Label>
                            <Input
                              id="contact-phone"
                              type="tel"
                              required
                              placeholder="+91 98765 43210"
                              value={form.phone}
                              onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                              }
                              className="h-10 border-primary/25 bg-background/70"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="contact-business">
                              Business / Brand Name
                            </Label>
                            <Input
                              id="contact-business"
                              placeholder="Your shop, startup, or brand"
                              value={form.businessName}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  businessName: e.target.value,
                                })
                              }
                              className="h-10 border-primary/25 bg-background/70"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-service">
                            Service Required
                          </Label>
                          <Select
                            value={form.service}
                            onValueChange={(value) =>
                              setForm({ ...form, service: value ?? "" })
                            }
                          >
                            <SelectTrigger
                              id="contact-service"
                              className="h-10 w-full border-primary/25 bg-background/70"
                            >
                              <SelectValue placeholder="Select a service..." />
                            </SelectTrigger>
                            <SelectContent>
                              {COLLABORATION_SERVICES.map((service) => (
                                <SelectItem key={service} value={service}>
                                  {service}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="contact-details">
                            Project Details *
                          </Label>
                          <Textarea
                            id="contact-details"
                            required
                            rows={4}
                            placeholder="Tell Jay about your brand, shoot location, deliverables, or campaign goals..."
                            value={form.details}
                            onChange={(e) =>
                              setForm({ ...form, details: e.target.value })
                            }
                            className="border-primary/25 bg-background/70"
                          />
                        </div>

                        {error && (
                          <p className="text-xs font-medium text-destructive">
                            {error}
                          </p>
                        )}

                        <Button
                          type="submit"
                          size="lg"
                          className="h-12 w-full rounded-full bg-gradient-to-r from-[#f0d170] via-[#d4af37] to-[#b89021] font-semibold text-black shadow-sm hover:brightness-105"
                        >
                          <Send className="mr-2 h-4 w-4" />
                          Submit Project Inquiry
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
