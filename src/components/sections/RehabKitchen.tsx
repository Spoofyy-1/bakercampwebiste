"use client";
import React from "react";
import { Compare } from "@/components/ui/compare";
import { IMAGES, REHAB_SCOPE, fmtUSD } from "@/data/property";
import { Label } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

const ALLOCATION = [
  { label: "Kitchen & both baths", value: 12000, pct: 48 },
  { label: "Outbuilding & gift-shop fit-out", value: 8000, pct: 32 },
  { label: "Furnishings & STR setup", value: 5000, pct: 20 },
];

function BeforeAfter({
  title,
  firstImage,
  secondImage,
  caption,
  compareClass = "h-[300px] w-full md:h-[380px]",
}: {
  title: string;
  firstImage: string;
  secondImage: string;
  caption: string;
  compareClass?: string;
}) {
  return (
    <div>
      <h3 className="mb-4 text-heading-sm font-medium text-obsidian">{title}</h3>
      <div className="border border-obsidian/15 bg-candlelight p-4">
        <div className="relative">
          <Compare
            firstImage={firstImage}
            secondImage={secondImage}
            firstImageClassName="object-cover object-center !rounded-none"
            secondImageClassname="object-cover object-center !rounded-none"
            className={compareClass}
            slideMode="hover"
            autoplay
            autoplayDuration={4200}
          />
          <span className="pointer-events-none absolute left-3 top-3 z-50 rounded bg-walnut-shell/85 px-2 py-1 text-[12px] tracking-label text-warm-parchment">
            BEFORE
          </span>
          <span className="pointer-events-none absolute right-3 top-3 z-50 rounded bg-amber-glow px-2 py-1 text-[12px] tracking-label text-walnut-shell">
            AFTER
          </span>
        </div>
      </div>
      <p className="mt-4 text-caption text-obsidian/60">{caption}</p>
    </div>
  );
}

export function RehabKitchen() {
  return (
    <section id="rehab" className="bg-warm-parchment py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <Label>The rehab · forcing the value</Label>
          <h2 className="mt-5 max-w-[24ch] text-heading text-obsidian md:text-display">
            Three transformations carry the After-Repair Value.
          </h2>
          <p className="mt-6 max-w-[60ch] text-body text-obsidian/70">
            Restoring the roadside barn unlocks a second income unit, a modern
            host kitchen lifts the nightly rate in the main Cape, and a
            lantern-lit backyard becomes the amenity guests book for. Drag the
            divider on each to see the planned change.
          </p>
        </Reveal>

        {/* Two before / afters */}
        <Reveal delay={0.05}>
          <div className="mt-[60px] grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
            <BeforeAfter
              title="The roadside barn"
              firstImage={IMAGES.barnBefore}
              secondImage={IMAGES.barnAfter}
              caption="The faded outbuilding → a restored, rentable barn. After image is a drop-in render (barn-after.jpg)."
            />
            <BeforeAfter
              title="The Cape kitchen"
              firstImage={IMAGES.kitchenBefore}
              secondImage={IMAGES.kitchenAfter}
              caption="The existing kitchen → the planned host kitchen. After image is a drop-in render (kitchen-after.jpg)."
            />
          </div>
        </Reveal>

        {/* Backyard — the showpiece */}
        <Reveal delay={0.05} className="mt-8">
          <BeforeAfter
            title="The backyard"
            firstImage={IMAGES.backyardBefore}
            secondImage={IMAGES.backyardAfter}
            compareClass="h-[360px] w-full md:h-[520px]"
            caption="The back of the Cape today → a lantern-lit patio with hot tub, fire feature, and outdoor shower. This is the amenity that earns five-star reviews and a premium nightly rate."
          />
        </Reveal>

        {/* Budget + scope */}
        <div className="mt-[64px] grid grid-cols-1 gap-12 border-t border-obsidian/15 pt-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <h3 className="text-heading-sm font-medium text-obsidian">
              Where the rehab budget goes
            </h3>
            <p className="mt-3 text-caption text-obsidian/65">
              A {fmtUSD(25000)} program — light, because the buildings are
              already sound. The lift comes from styling and the backyard, not
              structure.
            </p>
            <div className="mt-7 space-y-6">
              {ALLOCATION.map((a) => (
                <div key={a.label}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-caption text-obsidian">{a.label}</span>
                    <span className="text-caption text-muted-gold">
                      {fmtUSD(a.value)}
                    </span>
                  </div>
                  <div className="mt-2 h-[6px] w-full bg-obsidian/10">
                    <div
                      className="h-full bg-walnut-shell"
                      style={{ width: `${a.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.06}>
            <div className="grid grid-cols-1 gap-px overflow-hidden sm:grid-cols-2">
              {REHAB_SCOPE.map((item, i) => (
                <div
                  key={i}
                  className="border-b border-obsidian/15 py-6 pr-6 sm:[&:nth-child(odd)]:border-r sm:pr-8"
                >
                  <span className="text-caption text-muted-gold">0{i + 1}</span>
                  <h4 className="mt-2 text-subheading font-medium text-obsidian">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-caption leading-[1.5] text-obsidian/65">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
