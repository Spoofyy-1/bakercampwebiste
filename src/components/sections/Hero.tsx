"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { IMAGES, PROPERTY, fmtUSD } from "@/data/property";
import { Label, GhostLink } from "@/components/ui/primitives";

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section
      id="top"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-walnut-shell"
    >
      {/* Full-bleed photograph */}
      <motion.img
        src={IMAGES.capeFront}
        alt="The renovated white Cape at 1387 NH Route 103, under winter snow near Mount Sunapee"
        className="absolute inset-0 h-full w-full object-cover"
        initial={reduce ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: [0.23, 1, 0.32, 1] }}
        draggable={false}
      />
      {/* Soft legibility scrims — top (for the header) and bottom-left (for the
          overlay copy). No full-frame tint; the photograph still carries. */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-walnut-shell/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-walnut-shell/85 via-walnut-shell/20 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-walnut-shell/55 to-transparent" />

      {/* top-right category label, clear of the header */}
      <div className="absolute right-6 top-[88px] z-10 hidden text-right md:block">
        <Label tone="parchment">Case Study — 03255</Label>
      </div>

      {/* bottom-left overlay text */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-[1200px] px-6 pb-12 md:px-10 md:pb-[60px]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1], delay: 0.3 }}
          >
            <Label tone="parchment" className="text-amber-glow/90">
              The BRRRR Method · A Mt Sunapee Case Study
            </Label>
            <h1 className="mt-5 max-w-[16ch] text-[34px] leading-[1.1] text-warm-parchment md:text-display">
              Buy it tired.
              <br />
              Refinance it brilliant.
            </h1>
            <p className="mt-5 max-w-[54ch] text-body text-warm-parchment/85">
              {PROPERTY.blurb} One distressed parcel — bought, rehabbed, and
              repurposed into a year-round income property: two rentals + a
              roadside gift shop.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-caption text-warm-parchment/75">
              <span className="text-warm-parchment">{fmtUSD(PROPERTY.listPrice)}</span>
              <span className="text-warm-parchment/40">·</span>
              <span>{PROPERTY.beds} bd / {PROPERTY.baths} ba</span>
              <span className="text-warm-parchment/40">·</span>
              <span>{PROPERTY.sqft.toLocaleString()} sqft</span>
              <span className="text-warm-parchment/40">·</span>
              <span>{PROPERTY.type}</span>
            </div>

            <div className="mt-8">
              <GhostLink href="#method" tone="parchment">
                Walk the five steps ↓
              </GhostLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
