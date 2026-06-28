"use client";
import React from "react";
import { MAP_POINTS } from "@/data/property";
import { Label, GhostLink } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";
import { PropertyMap } from "@/components/sections/PropertyMap";

export function InteractiveMap() {
  return (
    <section id="map" className="bg-walnut-shell py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="flex items-start justify-between">
            <Label tone="parchment" className="text-amber-glow/90">
              The location, mapped
            </Label>
            <Label tone="parchment">Mt Sunapee · 03255</Label>
          </div>
          <h2 className="mt-6 max-w-[24ch] text-heading text-warm-parchment md:text-display">
            Everything that fills the calendar is within three miles.
          </h2>
          <p className="mt-6 max-w-[58ch] text-body text-warm-parchment/70">
            The subject property sits between the winter demand driver and the
            summer one — the geographic reason a short-term rental here books
            year-round. Pan the map or tap a pin to explore.
          </p>
        </Reveal>

        {/* Real OpenStreetMap, framed like a map pinned to the wall */}
        <Reveal delay={0.05}>
          <div className="mt-[60px] border border-aged-bronze">
            <PropertyMap />
          </div>
        </Reveal>

        {/* Legend / location list — also the accessible fallback */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-aged-bronze sm:grid-cols-2 lg:grid-cols-4">
          {MAP_POINTS.map((p) => (
            <a
              key={p.id}
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-walnut-shell/60 p-6 transition-colors hover:bg-walnut-shell/30"
            >
              <div className="flex items-center gap-2">
                <span
                  className={
                    "inline-block h-2.5 w-2.5 rounded-full " +
                    (p.primary ? "bg-amber-glow" : "bg-candlelight")
                  }
                />
                <span className="text-caption text-amber-glow">{p.label}</span>
              </div>
              <div className="mt-3 text-subheading text-warm-parchment">
                {p.name}
              </div>
              <p className="mt-2 text-caption leading-[1.5] text-warm-parchment/65">
                {p.note}
              </p>
            </a>
          ))}
        </div>

        <div className="mt-10">
          <GhostLink href={MAP_POINTS[0].href} tone="parchment">
            View the listing on Redfin ↗
          </GhostLink>
        </div>
      </div>
    </section>
  );
}
