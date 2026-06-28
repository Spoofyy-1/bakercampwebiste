"use client";
import React from "react";
import { IMAGES, PROPERTY, fmtUSD } from "@/data/property";
import { Label } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

const FACTS = [
  { k: "List price", v: fmtUSD(PROPERTY.listPrice) },
  { k: "Bedrooms", v: `${PROPERTY.beds}` },
  { k: "Bathrooms", v: `${PROPERTY.baths}` },
  { k: "Living area", v: `${PROPERTY.sqft.toLocaleString()} sqft` },
  { k: "Structures", v: "Cape + 2 outbuildings" },
  { k: "Income units", v: "2 rentals + gift shop" },
];

const BUILDINGS = [
  { src: IMAGES.capeFront, cap: "The main Cape — four bedrooms, the anchor rental." },
  { src: IMAGES.shedLoon, cap: "The roadside shed — a turnkey retail / rental face." },
  { src: IMAGES.sunporch, cap: "The glassed sun porch — three-season common space." },
];

export function PropertySpotlight() {
  return (
    <section id="property" className="bg-candlelight py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Label>The asset</Label>
              <h2 className="mt-5 max-w-[18ch] text-heading text-obsidian md:text-display">
                Three buildings the market priced as one.
              </h2>
            </div>
            <p className="max-w-[42ch] text-body text-obsidian/70">
              {PROPERTY.blurb}
            </p>
          </div>
        </Reveal>

        {/* Two-column gallery — left square, right wide */}
        <Reveal delay={0.05}>
          <div className="mt-[60px] grid grid-cols-1 gap-5 md:grid-cols-12">
            <figure className="md:col-span-5">
              <img
                src={IMAGES.capeAngle}
                alt="The white Cape at 1387 NH Route 103"
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
              <figcaption className="mt-4 text-caption text-obsidian/70">
                1387 NH Route 103 · {PROPERTY.town}
              </figcaption>
            </figure>
            <figure className="md:col-span-7">
              <img
                src={IMAGES.compound}
                alt="The shop, the barn, and the Cape on one parcel"
                className="aspect-[4/3] w-full object-cover md:aspect-[16/10]"
                loading="lazy"
              />
              <figcaption className="mt-4 text-caption text-obsidian/70">
                One parcel from the road — the shop, the red barn, and the Cape.
              </figcaption>
            </figure>
          </div>
        </Reveal>

        {/* Three-up building row */}
        <Reveal delay={0.08}>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {BUILDINGS.map((b, i) => (
              <figure key={i}>
                <img
                  src={b.src}
                  alt={b.cap}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="mt-3 text-caption text-obsidian/70">
                  {b.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        {/* Facts strip */}
        <Reveal delay={0.1}>
          <dl className="mt-[60px] grid grid-cols-2 gap-y-9 border-t border-obsidian/15 pt-10 md:grid-cols-6">
            {FACTS.map((f) => (
              <div key={f.k} className="pr-4">
                <dt className="text-caption text-muted-gold">{f.k}</dt>
                <dd className="mt-2 text-subheading text-obsidian">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
