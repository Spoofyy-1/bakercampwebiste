"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  DEAL,
  ACQUISITION,
  INCOME,
  OPEX,
  PROFORMA,
  fmtUSD,
  fmtPct,
} from "@/data/property";
import { Label } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/reveal";

function CountUp({
  value,
  format,
}: {
  value: number;
  format: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mv = useMotionValue(0);
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(format(0));

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(format(value));
      return;
    }
    const controls = animate(mv, value, {
      duration: 1.3,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (v) => setDisplay(format(v)),
    });
    return controls.stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

const HEADLINE = [
  { label: "Net operating income", value: PROFORMA.noi, fmt: fmtUSD },
  { label: "Cap rate", value: PROFORMA.capRate, fmt: fmtPct },
  { label: "Annual cash flow", value: PROFORMA.cashFlow, fmt: fmtUSD },
  { label: "Cash-on-cash", value: PROFORMA.cashOnCash, fmt: fmtPct },
];

const WATERFALL = [
  { label: "Gross potential income", value: PROFORMA.grossPotential, sign: "" },
  { label: "Vacancy & credit loss", value: PROFORMA.vacancy, sign: "−" },
  { label: "Effective revenue", value: PROFORMA.grossRevenue, sign: "=", strong: true },
  { label: "Operating expenses", value: PROFORMA.opex, sign: "−" },
  { label: "Net operating income", value: PROFORMA.noi, sign: "=", strong: true },
  { label: "Mortgage — principal & interest", value: PROFORMA.debtService, sign: "−" },
  { label: "Pre-tax annual cash flow", value: PROFORMA.cashFlow, sign: "=", strong: true },
];

export function Financials() {
  return (
    <section id="numbers" className="bg-walnut-shell py-[100px] text-warm-parchment">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <Reveal>
          <div className="flex items-start justify-between">
            <Label tone="parchment" className="text-amber-glow/90">
              The pro-forma
            </Label>
            <Label tone="parchment">Illustrative</Label>
          </div>
          <h2 className="mt-6 max-w-[24ch] text-heading text-warm-parchment md:text-display">
            {fmtUSD(PROFORMA.noi)} of NOI on a {fmtPct(PROFORMA.capRate)} cap.
          </h2>
          <p className="mt-6 max-w-[58ch] text-body text-warm-parchment/70">
            Two short-term rentals and a roadside gift shop gross{" "}
            {fmtUSD(PROFORMA.grossMonthly)} a month. Against a single mortgage and
            a light {fmtUSD(DEAL.renovation)} rehab, here is how the deal pencils.
          </p>
        </Reveal>

        {/* Headline metrics */}
        <Reveal delay={0.05}>
          <div className="mt-[60px] grid grid-cols-2 gap-px overflow-hidden border border-aged-bronze md:grid-cols-4">
            {HEADLINE.map((m) => (
              <div key={m.label} className="bg-walnut-shell/50 p-7">
                <div className="text-[30px] font-medium leading-none text-amber-glow md:text-display">
                  <CountUp value={m.value} format={m.fmt} />
                </div>
                <div className="mt-3 text-caption text-warm-parchment/70">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Financing + income */}
        <div className="mt-[64px] grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
          <Reveal>
            <h3 className="text-subheading text-warm-parchment">
              Acquisition &amp; financing
            </h3>
            <dl className="mt-6 divide-y divide-aged-bronze border-y border-aged-bronze">
              {ACQUISITION.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between py-4">
                  <dt className="text-caption text-warm-parchment/75">
                    {row.label}
                    {row.note && (
                      <span className="ml-2 text-warm-parchment/40">({row.note})</span>
                    )}
                  </dt>
                  <dd className="text-caption text-warm-parchment">
                    {fmtUSD(row.value)}
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-caption text-warm-parchment/75">
                  Annual debt service (P&amp;I)
                </dt>
                <dd className="text-caption text-warm-parchment">
                  {fmtUSD(DEAL.debtService)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-subheading text-warm-parchment">Cash invested</dt>
                <dd className="text-subheading text-amber-glow">
                  {fmtUSD(PROFORMA.cashInvested)}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="text-subheading text-warm-parchment">
              Three income streams
            </h3>
            <table className="mt-6 w-full text-left">
              <thead>
                <tr className="border-b border-aged-bronze text-caption text-warm-parchment/50">
                  <th className="pb-3 font-normal">Unit</th>
                  <th className="pb-3 text-right font-normal">Monthly</th>
                  <th className="pb-3 text-right font-normal">Annual</th>
                </tr>
              </thead>
              <tbody>
                {INCOME.map((k) => (
                  <tr key={k.unit} className="border-b border-aged-bronze/60">
                    <td className="py-3 pr-3 text-caption text-warm-parchment/85">
                      {k.unit}
                      <span className="block text-[12px] text-warm-parchment/45">
                        {k.kind}
                      </span>
                    </td>
                    <td className="py-3 text-right text-caption text-warm-parchment/80">
                      {fmtUSD(k.monthly)}
                    </td>
                    <td className="py-3 text-right text-caption text-warm-parchment">
                      {fmtUSD(k.monthly * 12)}
                    </td>
                  </tr>
                ))}
                <tr>
                  <td className="py-4 text-subheading text-warm-parchment">
                    Gross potential
                  </td>
                  <td className="py-4 text-right text-subheading text-amber-glow">
                    {fmtUSD(PROFORMA.grossMonthly)}
                  </td>
                  <td className="py-4 text-right text-subheading text-amber-glow">
                    {fmtUSD(PROFORMA.grossPotential)}
                  </td>
                </tr>
              </tbody>
            </table>
          </Reveal>
        </div>

        {/* Waterfall + operating expenses */}
        <div className="mt-[64px] grid grid-cols-1 gap-10 border-t border-aged-bronze pt-12 md:grid-cols-2 md:gap-12">
          <Reveal>
            <h3 className="text-subheading text-warm-parchment">
              From revenue to cash flow
            </h3>
            <dl className="mt-6 divide-y divide-aged-bronze border-y border-aged-bronze">
              {WATERFALL.map((w) => (
                <div
                  key={w.label}
                  className="flex items-baseline justify-between py-4"
                >
                  <dt
                    className={
                      w.strong
                        ? "text-subheading text-warm-parchment"
                        : "text-caption text-warm-parchment/75"
                    }
                  >
                    <span className="mr-2 inline-block w-3 text-amber-glow/70">
                      {w.sign}
                    </span>
                    {w.label}
                  </dt>
                  <dd
                    className={
                      w.strong
                        ? "text-subheading text-amber-glow"
                        : "text-caption text-warm-parchment"
                    }
                  >
                    {fmtUSD(w.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.08}>
            <h3 className="text-subheading text-warm-parchment">
              Operating expenses
            </h3>
            <dl className="mt-6 divide-y divide-aged-bronze border-y border-aged-bronze">
              {OPEX.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between py-4">
                  <dt className="text-caption text-warm-parchment/75">{row.label}</dt>
                  <dd className="text-caption text-warm-parchment">
                    {fmtUSD(row.value)}
                  </dd>
                </div>
              ))}
              <div className="flex items-baseline justify-between py-4">
                <dt className="text-subheading text-warm-parchment">Total opex</dt>
                <dd className="text-subheading text-amber-glow">
                  {fmtUSD(PROFORMA.opex)}
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-caption leading-[1.55] text-warm-parchment/55">
              ~{fmtPct(PROFORMA.opex / PROFORMA.grossRevenue)} of effective
              revenue — lean, because the owner self-manages the booking calendar
              and the gift shop shares utilities with the main Cape.
            </p>
          </Reveal>
        </div>

        <p className="mt-[60px] max-w-[70ch] text-[13px] leading-[1.6] text-warm-parchment/45">
          Illustrative pro-forma for demonstration only. Purchase price, rents,
          the gift-shop income, operating expenses, cap rate, and financing are
          buyer-supplied assumptions — not an appraisal, offer, or financial
          advice. Actual results depend on acquisition terms, occupancy, and
          local short-term-rental regulation in the Town of Newbury, NH.
        </p>
      </div>
    </section>
  );
}
