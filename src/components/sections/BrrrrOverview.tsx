"use client";
import React from "react";
import { BRRRR_STEPS } from "@/data/property";
import { Label } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

export function BrrrrOverview() {
  return (
    <section id="method" className="bg-warm-parchment py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <Label>The method</Label>
          <h2 className="mt-5 max-w-[20ch] text-heading text-obsidian md:text-display">
            BRRRR turns one tired parcel into a self-funding portfolio.
          </h2>
          <p className="mt-6 max-w-[62ch] text-body text-obsidian/70">
            Buy, Rehab, Rent, Refinance, Repeat. Instead of trading time for a
            one-off profit, BRRRR forces a property's value up, borrows that new
            value back out, and keeps the asset earning. For 1387 Route 103 —
            three buildings on one lot, wrapped around a four-season resort —
            every letter of the acronym has something to work with.
          </p>
        </Reveal>

        <RevealGroup className="mt-[60px] border-t border-obsidian/15">
          {BRRRR_STEPS.map((step, i) => (
            <RevealItem key={i}>
              <div className="grid grid-cols-1 gap-5 border-b border-obsidian/15 py-9 md:grid-cols-12 md:gap-8">
                <div className="flex items-baseline gap-5 md:col-span-4">
                  <span className="text-display font-medium leading-none text-obsidian">
                    {step.letter}
                  </span>
                  <span className="mt-1 text-caption text-muted-gold">
                    0{i + 1}
                  </span>
                  <h3 className="text-heading-sm font-medium text-obsidian">
                    {step.title}
                  </h3>
                </div>
                <p className="text-subheading text-obsidian md:col-span-4">
                  {step.line}
                </p>
                <p className="text-caption leading-[1.5] text-obsidian/65 md:col-span-4">
                  {step.detail}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
