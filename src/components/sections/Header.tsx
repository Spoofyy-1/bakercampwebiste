"use client";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { OutlinedButton } from "@/components/ui/primitives";
import { IconMenu2, IconX } from "@tabler/icons-react";

const NAV = [
  { label: "Method", href: "#method" },
  { label: "Property", href: "#property" },
  { label: "Map", href: "#map" },
  { label: "The Rehab", href: "#rehab" },
  { label: "Vs. Other Plays", href: "#compare" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section tracking for the amber underline.
  useEffect(() => {
    const ids = ["method", "property", "map", "rehab", "compare", "numbers"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const onCream = scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 z-[100] w-full transition-colors duration-300 ease-out",
        onCream
          ? "bg-warm-parchment/95 backdrop-blur-sm border-b border-obsidian/10"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-6 md:px-10">
        <a
          href="#top"
          className={cn(
            "wordmark text-caption font-medium transition-colors",
            onCream ? "text-obsidian" : "text-warm-parchment"
          )}
        >
          THE SUNAPEE BRRRR
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "text-caption transition-colors duration-200 border-b pb-[2px]",
                  onCream ? "text-obsidian/80 hover:text-obsidian" : "text-warm-parchment/85 hover:text-warm-parchment",
                  isActive ? "border-amber-glow" : "border-transparent"
                )}
              >
                {item.label}
              </a>
            );
          })}
          <OutlinedButton
            href="#numbers"
            variant={onCream ? "cream" : "dark"}
            className="!py-[7px] !px-[16px]"
          >
            The Numbers
          </OutlinedButton>
        </nav>

        {/* mobile toggle */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "lg:hidden",
            onCream ? "text-obsidian" : "text-warm-parchment"
          )}
        >
          {open ? <IconX size={24} /> : <IconMenu2 size={24} />}
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <div className="lg:hidden bg-warm-parchment border-b border-obsidian/10 px-6 pb-6 pt-2">
          <nav className="flex flex-col gap-4">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-subheading text-obsidian/85 border-b border-obsidian/10 pb-3"
              >
                {item.label}
              </a>
            ))}
            <OutlinedButton
              href="#numbers"
              variant="cream"
              className="mt-2 justify-center"
              onClick={() => setOpen(false)}
            >
              The Numbers
            </OutlinedButton>
          </nav>
        </div>
      )}
    </header>
  );
}
