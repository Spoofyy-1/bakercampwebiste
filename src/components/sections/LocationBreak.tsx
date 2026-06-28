"use client";
import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { IMAGES } from "@/data/property";
import { Label } from "@/components/ui/primitives";

const SEASONS = [
  {
    season: "Nov — Mar",
    driver: "Mount Sunapee",
    line: "Lifts ~1.5 miles up Route 103 fill the winter calendar with skiers who book whole houses.",
  },
  {
    season: "Jun — Sep",
    driver: "Lake Sunapee",
    line: "The State Beach and boat launch carry summer occupancy where most ski towns go dark.",
  },
  {
    season: "Apr · Oct",
    driver: "Leaf & shoulder",
    line: "Foliage weekends and lake-town events keep the shoulders from emptying out.",
  },
];

export function LocationBreak() {
  const reduce = useReducedMotion();
  return (
    <section className="relative w-full overflow-hidden bg-walnut-shell">
      <img
        src={IMAGES.backyardAfter}
        alt="The renovated backyard at dusk — hot tub, fire feature, and string lights"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-walnut-shell via-walnut-shell/70 to-walnut-shell/45" />

      <div className="relative mx-auto max-w-[1200px] px-6 py-[100px] md:px-10 md:py-[120px]">
        <div className="flex items-start justify-between">
          <Label tone="parchment" className="text-amber-glow/90">
            Why this lot
          </Label>
          <Label tone="parchment">Location</Label>
        </div>

        <motion.h2
          initial={reduce ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 max-w-[22ch] text-heading text-warm-parchment md:text-display"
        >
          Two demand seasons, one address — the engine behind a short-term
          rental that doesn't go dark.
        </motion.h2>

        <div className="mt-[60px] grid grid-cols-1 gap-px overflow-hidden border border-aged-bronze md:grid-cols-3">
          {SEASONS.map((s) => (
            <div key={s.season} className="bg-walnut-shell/60 p-7 md:p-9">
              <div className="text-caption text-amber-glow">{s.season}</div>
              <div className="mt-3 text-heading-sm text-warm-parchment">
                {s.driver}
              </div>
              <p className="mt-3 text-caption leading-[1.5] text-warm-parchment/75">
                {s.line}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
