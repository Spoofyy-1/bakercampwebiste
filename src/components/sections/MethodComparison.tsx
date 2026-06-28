"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { METHODS } from "@/data/property";
import { Label } from "@/components/ui/primitives";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";

const MATRIX_ROWS: { label: string; key: keyof (typeof METHODS)[number] }[] = [
  { label: "Keeps the asset", key: "keepsAsset" },
  { label: "Recycles your capital", key: "recyclesCapital" },
  { label: "Annual income", key: "income" },
  { label: "Forced appreciation", key: "forcedAppreciation" },
];

export function MethodComparison() {
  return (
    <section id="compare" className="bg-candlelight py-[100px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <Label>The case for BRRRR</Label>
          <h2 className="mt-5 max-w-[24ch] text-heading text-obsidian md:text-display">
            Four ways to play this lot. Only one keeps the income and the capital.
          </h2>
          <p className="mt-6 max-w-[60ch] text-body text-obsidian/70">
            Flipping, holding, and buying turnkey each give up something this
            property is unusually good at producing. Here is how the same parcel
            performs under each strategy.
          </p>
        </Reveal>

        {/* Narrative cards */}
        <RevealGroup className="mt-[60px] grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {METHODS.map((m) => (
            <RevealItem key={m.key}>
              <article
                className={cn(
                  "flex h-full flex-col border p-7",
                  m.recommended
                    ? "border-amber-glow bg-warm-parchment"
                    : "border-obsidian/15 bg-candlelight"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-heading-sm font-medium text-obsidian">
                    {m.name}
                  </h3>
                </div>
                <span
                  className={cn(
                    "mt-2 inline-block w-fit text-caption",
                    m.recommended ? "text-muted-gold" : "text-obsidian/45"
                  )}
                >
                  {m.tag}
                </span>
                <p className="mt-5 text-caption leading-[1.55] text-obsidian/75">
                  {m.summary}
                </p>
                <p className="mt-5 border-t border-obsidian/10 pt-5 text-caption leading-[1.55] text-obsidian/60">
                  {m.why}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Attribute matrix */}
        <Reveal delay={0.05}>
          <div className="mt-[64px] overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-obsidian/20">
                  <th className="py-5 pr-4 text-caption font-medium text-muted-gold">
                    {""}
                  </th>
                  {METHODS.map((m) => (
                    <th
                      key={m.key}
                      className={cn(
                        "py-5 px-4 text-caption font-medium",
                        m.recommended ? "text-obsidian" : "text-obsidian/70"
                      )}
                    >
                      {m.name}
                      {m.recommended && (
                        <span className="ml-2 align-middle text-[11px] text-muted-gold">
                          ✦
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-obsidian/12">
                    <td className="py-5 pr-4 text-caption text-obsidian/70">
                      {row.label}
                    </td>
                    {METHODS.map((m) => (
                      <td
                        key={m.key}
                        className={cn(
                          "py-5 px-4 text-caption",
                          m.recommended
                            ? "bg-amber-glow/25 text-obsidian"
                            : "text-obsidian/75"
                        )}
                      >
                        {String(m[row.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
