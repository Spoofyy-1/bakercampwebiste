"use client";
import React, { useState } from "react";
import { PROPERTY } from "@/data/property";
import { OutlinedButton, GhostLink, Label } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

const LINKS = [
  { label: "The method", href: "#method" },
  { label: "The asset", href: "#property" },
  { label: "The map", href: "#map" },
  { label: "The rehab", href: "#rehab" },
  { label: "Vs. other plays", href: "#compare" },
  { label: "The numbers", href: "#numbers" },
];

export function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="bg-walnut-shell text-warm-parchment">
      {/* Closing statement */}
      <div className="border-b border-aged-bronze">
        <div className="mx-auto max-w-[1200px] px-6 py-[100px] md:px-10">
          <Reveal>
            <Label tone="parchment" className="text-amber-glow/90">
              The cycle, in one line
            </Label>
            <h2 className="mt-6 max-w-[20ch] text-heading text-warm-parchment md:text-display">
              One tired parcel in. Three Sunapee income streams out.
            </h2>
            <p className="mt-6 max-w-[56ch] text-body text-warm-parchment/70">
              Bought below value, rebuilt into income, and refinanced so the
              capital walks back out the door — ready for the next one. That is
              the whole loop, and 1387 Route 103 runs every step of it.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <OutlinedButton
                href="https://www.redfin.com/NH/Mt-Sunapee/1387-New-Hampshire-Route-103-03255/home/187007178"
                variant="dark"
              >
                View the listing ↗
              </OutlinedButton>
              <OutlinedButton href="#numbers" variant="dark">
                Re-read the pro-forma
              </OutlinedButton>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer grid */}
      <div className="mx-auto max-w-[1200px] px-6 py-[60px] md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="wordmark text-caption font-medium text-warm-parchment">
              THE SUNAPEE BRRRR
            </div>
            <p className="mt-4 max-w-[34ch] text-caption text-warm-parchment/60">
              {PROPERTY.address} · {PROPERTY.town}. A BRRRR-method case study and
              short-term-rental concept.
            </p>
          </div>

          <nav className="md:col-span-3">
            <div className="mb-5 text-caption text-warm-parchment/45">Sections</div>
            <ul className="flex flex-col gap-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <GhostLink href={l.href} tone="parchment" className="border-b-0 pb-0">
                    {l.label}
                  </GhostLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <div className="mb-5 text-caption text-warm-parchment/45">
              Request the underwriting model
            </div>
            {sent ? (
              <p className="text-caption text-amber-glow">
                Thanks — the full model would be on its way.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="flex flex-col gap-3"
              >
                <input
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full rounded-lg border border-warm-parchment/40 bg-transparent px-4 py-3 text-caption text-warm-parchment placeholder:text-warm-parchment/40 focus:border-amber-glow focus:outline-none"
                />
                <OutlinedButton variant="dark" className="justify-center">
                  Send it over
                </OutlinedButton>
              </form>
            )}
          </div>
        </div>

        <div className="mt-[60px] flex flex-col gap-3 border-t border-aged-bronze pt-8 text-[13px] text-warm-parchment/45 md:flex-row md:items-center md:justify-between">
          <span>
            © {2026} The Sunapee BRRRR · Illustrative case study, not an offer or
            financial advice.
          </span>
          <span>
            Listing facts via Redfin / Zillow · Imagery representative ·
            Built with the BRRRR method in mind.
          </span>
        </div>
      </div>
    </footer>
  );
}
