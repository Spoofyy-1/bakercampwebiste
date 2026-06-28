"use client";
import React from "react";
import { cn } from "@/lib/utils";

/* Small caption / category label — ModernEra 400, 16px, letter-spaced */
export function Label({
  children,
  className,
  tone = "obsidian",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "obsidian" | "parchment" | "gold";
}) {
  return (
    <span
      className={cn(
        "tracking-label text-caption uppercase",
        tone === "obsidian" && "text-obsidian/70",
        tone === "parchment" && "text-warm-parchment/80",
        tone === "gold" && "text-muted-gold",
        className
      )}
    >
      {children}
    </span>
  );
}

/* Outlined action button. Cream variant = obsidian border, fills obsidian on
   hover. Dark variant = parchment border, fills parchment on hover. */
export function OutlinedButton({
  children,
  href,
  onClick,
  variant = "cream",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "cream" | "dark";
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-lg px-[18px] py-[14px] text-caption font-medium transition-colors duration-200 ease-out border";
  const tone =
    variant === "cream"
      ? "border-obsidian text-obsidian hover:bg-obsidian hover:text-warm-parchment"
      : "border-warm-parchment text-warm-parchment hover:bg-warm-parchment hover:text-walnut-shell";

  if (href) {
    return (
      <a href={href} onClick={onClick} className={cn(base, tone, className)}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cn(base, tone, className)}>
      {children}
    </button>
  );
}

/* Ghost link — the bottom border IS the affordance. */
export function GhostLink({
  children,
  href,
  onClick,
  tone = "obsidian",
  className,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  tone?: "obsidian" | "gold" | "parchment";
  className?: string;
}) {
  const color =
    tone === "obsidian"
      ? "text-obsidian border-obsidian hover:border-obsidian/40"
      : tone === "gold"
      ? "text-muted-gold border-muted-gold hover:border-muted-gold/40"
      : "text-warm-parchment border-muted-gold hover:border-warm-parchment";
  return (
    <a
      href={href}
      onClick={onClick}
      className={cn(
        "inline-block text-caption font-medium border-b pb-[6px] transition-colors duration-200 ease-out",
        color,
        className
      )}
    >
      {children}
    </a>
  );
}

/* Section shell — 1200px, generous vertical rhythm. */
export function Section({
  id,
  children,
  className,
  surface = "parchment",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  surface?: "parchment" | "candlelight" | "walnut";
}) {
  const bg =
    surface === "parchment"
      ? "bg-warm-parchment text-obsidian"
      : surface === "candlelight"
      ? "bg-candlelight text-obsidian"
      : "bg-walnut-shell text-warm-parchment";
  return (
    <section id={id} className={cn("w-full", bg, className)}>
      <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10">
        {children}
      </div>
    </section>
  );
}
