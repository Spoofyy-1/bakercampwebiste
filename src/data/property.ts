/* ------------------------------------------------------------------
   1387 New Hampshire Route 103, Mt Sunapee (Newbury), NH 03255
   Source listing facts (Redfin/Zillow): $597,000 · 4 bd / 2 ba ·
   1,528 sqft · "recently renovated 4-bedroom Cape with income
   potential … two additional rental buildings on the property …
   minutes from Mount Sunapee slopes and Lake Sunapee State beach."

   All financial figures below are an ILLUSTRATIVE pro-forma built to
   demonstrate the BRRRR method — not an appraisal or financial advice.
------------------------------------------------------------------ */

const U = "https://images.unsplash.com/";
export const img = (id: string, w = 1600) =>
  `${U}${id}?auto=format&fit=crop&w=${w}&q=80`;

/* Real photos from the listing (recovered + served from /public/listing).
   The two "after" renovation renders are drop-in slots seeded with temporary
   stand-ins — overwrite barn-after.jpg / kitchen-after.jpg to use the real ones. */
export const IMAGES = {
  // Exteriors
  capeFront: "/listing/cape-front.webp",
  capeAngle: "/listing/cape-angle.webp",
  compound: "/listing/compound.webp", // green shop + red barn + white Cape
  shedLoon: "/listing/shed-loon.webp", // green "Firewood / Kindling" shed
  // Interiors
  mudroom: "/listing/mudroom.webp",
  bathVessel: "/listing/bath-vessel.webp",
  bathSubway: "/listing/bath-subway.png",
  pantry: "/listing/pantry.webp",
  sunporch: "/listing/sunporch.webp",
  living: "/listing/living.webp",
  bedroom: "/listing/bedroom.webp",
  builtins: "/listing/builtins.webp",
  kitchenAlt: "/listing/kitchen-alt.webp",
  // Before / after pairs
  kitchenBefore: "/listing/kitchen-before.webp",
  kitchenAfter: "/listing/kitchen-after.jpg",
  barnBefore: "/listing/barn-before.jpg",
  barnAfter: "/listing/barn-after.jpg",
  backyardBefore: "/listing/backyard-before.jpg",
  backyardAfter: "/listing/backyard-after.jpg",
  // Legacy aliases (still referenced by a few sections)
  heroExterior: "/listing/cape-front.webp",
  locationSki: "/listing/cape-angle.webp",
  houseExterior: "/listing/compound.webp",
  lakeHouse: "/listing/cape-front.webp",
};

export const PROPERTY = {
  name: "The Sunapee Compound",
  address: "1387 NH Route 103",
  town: "Mt Sunapee · Newbury, NH 03255",
  listPrice: 597000,
  beds: 4,
  baths: 2,
  sqft: 1528,
  type: "Cape + two outbuildings",
  blurb:
    "A dated 4-bedroom Cape with two additional buildings on the lot — minutes from the lifts at Mount Sunapee and the State Beach and boat launch on Lake Sunapee.",
};

/* ----------------------------- BRRRR ----------------------------- */
export const BRRRR_STEPS = [
  {
    letter: "B",
    title: "Buy",
    line: "Acquire below replacement cost — a multi-building lot the market prices as one tired single-family.",
    detail:
      "Purchase the Cape and its two outbuildings as a single distressed parcel, not three finished rentals. The spread between what it sells for and what it is worth stabilized is the entire engine.",
  },
  {
    letter: "R",
    title: "Rehab",
    line: "Force value: modernize the Cape and put the outbuildings to work.",
    detail:
      "Gut the kitchen, refresh the baths, finish the carriage building into a 2-bed rental, and turn the roadside building into a gift shop. One parcel becomes three income streams.",
  },
  {
    letter: "R",
    title: "Rent",
    line: "Repurpose as Airbnb — two rentals and a gift shop feeding off year-round demand.",
    detail:
      "Ski season fills the calendar November–March; the lake fills it June–September. A short-term-rental program more than doubles the top line of a long-term lease.",
  },
  {
    letter: "R",
    title: "Refinance",
    line: "Pull most of your capital back out at the new, higher stabilized value.",
    detail:
      "A cash-out refinance against the After-Repair Value returns roughly 95% of the cash deployed — tax-free, because borrowed money is not income.",
  },
  {
    letter: "R",
    title: "Repeat",
    line: "Redeploy the recovered capital into the next compound. Compound, don't cash out.",
    detail:
      "With nearly all of your capital back in hand and a cash-flowing asset retained, the same dollars go to work again. That recycling is why BRRRR scales where flipping stalls.",
  },
];

/* --------------------------- Financials -------------------------- */
/* The deal as underwritten by the buyer. Illustrative — not advice. */
export const DEAL = {
  purchasePrice: 574000,
  downPayment: 143000,
  loanAmount: 431000,
  rate: 0.0675,
  renovation: 25000,
  debtService: 33600, // annual principal + interest
  cashInvested: 168000, // down payment + renovation
};

export const ACQUISITION = [
  { label: "Purchase price", value: 574000, note: "" },
  { label: "Down payment", value: 143000, note: "cash, ~25%" },
  { label: "Mortgage @ 6.75%", value: 431000, note: "30-yr" },
  { label: "Renovation", value: 25000, note: "cash" },
];

export const INCOME = [
  { unit: "Main Cape — 4 bd / 2 ba", kind: "Short-term rental", monthly: 8000 },
  { unit: "Carriage unit — 2 bd / 2 ba", kind: "Short-term rental", monthly: 5000 },
  { unit: "Roadside gift shop", kind: "Retail", monthly: 400 },
];

export const PROFORMA = {
  grossMonthly: 13400,
  grossPotential: 160800,
  vacancy: 4800,
  grossRevenue: 156000, // effective, net of vacancy
  opex: 36000,
  noi: 120000,
  capRate: 0.08,
  debtService: 33600,
  cashFlow: 86400,
  cashInvested: 168000,
  cashOnCash: 0.51,
};

export const OPEX = [
  { label: "Property taxes", value: 5000 },
  { label: "Insurance", value: 6000 },
  { label: "Management & utilities", value: 24000 },
  { label: "Supplies & maintenance", value: 1000 },
];

/* ---------------------- Method comparison ----------------------- */
export const METHODS = [
  {
    key: "brrrr",
    name: "BRRRR",
    tag: "Recommended",
    recommended: true,
    summary:
      "Buy under market, force value through reno + STR conversion, refinance the capital back out, keep the cash-flowing asset, repeat.",
    keepsAsset: "Yes",
    recyclesCapital: "≈ 95%",
    income: "$156k / yr",
    forcedAppreciation: "Yes — reno + 3 streams",
    why: "The lot's three buildings and the ski-plus-lake demand are tailor-made for forced appreciation and recurring income. BRRRR captures both and frees the capital to do it again.",
  },
  {
    key: "flip",
    name: "Fix & Flip",
    tag: "Leaves money on the table",
    recommended: false,
    summary:
      "Renovate and sell for a one-time lump sum, then start over from zero.",
    keepsAsset: "No",
    recyclesCapital: "Sale proceeds (taxed)",
    income: "None after sale",
    forcedAppreciation: "Yes — but sold off",
    why: "You'd build the value, then hand the year-round cash flow to the buyer — and pay short-term gains plus ~8% in selling costs. Sunapee's seasonal buyer pool also slows resale.",
  },
  {
    key: "hold",
    name: "Long-term Buy & Hold",
    tag: "Under-uses the location",
    recommended: false,
    summary:
      "Rent the buildings on annual leases and hold for slow appreciation.",
    keepsAsset: "Yes",
    recyclesCapital: "No — capital trapped",
    income: "≈ $65k LTR / yr",
    forcedAppreciation: "Minimal",
    why: "A long-term lease collects less than half the short-term top line, and with no refinance event your capital stays trapped — so you can never scale to the next deal.",
  },
  {
    key: "turnkey",
    name: "Turnkey / As-is STR",
    tag: "No equity created",
    recommended: false,
    summary: "Buy at retail and operate as-is with no renovation.",
    keepsAsset: "Yes",
    recyclesCapital: "No — nothing to pull out",
    income: "≈ $90k STR / yr",
    forcedAppreciation: "None",
    why: "Skipping the rehab means there's no forced appreciation — and with no new equity, there's nothing to refinance out. Your capital stays stuck in a single deal.",
  },
];

/* ----------------------- Rehab scope ----------------------------- */
export const REHAB_SCOPE = [
  {
    title: "Gut & modernize the kitchen",
    body: "Tired oak-and-laminate galley → a bright, durable host kitchen that photographs well and survives turnover traffic.",
  },
  {
    title: "Refresh both bathrooms",
    body: "New vanities, tile, and fixtures — the line items guests rate hardest and the cheapest way to lift ADR.",
  },
  {
    title: "Convert the carriage building → 2-bed rental",
    body: "Insulate, finish, and plumb the larger outbuilding into a self-contained 2-bed / 2-bath unit with its own entrance.",
  },
  {
    title: "Reopen the roadside building → gift shop",
    body: "A small retail storefront facing Route 103 — steady foot-traffic income and a marketing front for the rentals.",
  },
  {
    title: "Amenitize for short-term rental",
    body: "Hot tub, fire pit, smart locks, fast wifi, and a full furnishing package across both rentals.",
  },
  {
    title: "Curb appeal & systems",
    body: "Exterior refresh, landscaping, and mechanical/safety updates so the appraisal supports the refinance.",
  },
];

/* ------------------------- Map points ---------------------------- */
export const MAP_POINTS = [
  {
    id: "property",
    name: "The Sunapee Compound",
    label: "1387 NH Route 103",
    href: "https://www.redfin.com/NH/Mt-Sunapee/1387-New-Hampshire-Route-103-03255/home/187007178",
    note: "3-key short-term-rental compound — the subject property.",
    lat: 43.3405,
    lng: -72.0643,
    primary: true,
  },
  {
    id: "resort",
    name: "Mount Sunapee Resort",
    label: "~1.5 mi · winter demand",
    href: "https://www.mountsunapee.com/",
    note: "66 trails and a state-park summit — the engine behind Nov–Mar occupancy.",
    lat: 43.3173,
    lng: -72.0806,
    primary: false,
  },
  {
    id: "beach",
    name: "Lake Sunapee State Beach",
    label: "~2 mi · summer demand",
    href: "https://www.nhstateparks.org/visit/state-parks/mount-sunapee-state-park-beach",
    note: "Swimming, boat launch, and lakeshore that fills the calendar Jun–Sep.",
    lat: 43.3793,
    lng: -72.0487,
    primary: false,
  },
  {
    id: "harbor",
    name: "Newbury Harbor",
    label: "~3 mi · dining & marina",
    href: "https://www.lakesunapeenh.org/",
    note: "Restaurants, the town wharf, and the Sunapee Cruise dock.",
    lat: 43.3224,
    lng: -72.0359,
    primary: false,
  },
];

export const fmtUSD = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });

export const fmtPct = (n: number) =>
  `${Math.round(n * 100)}%`;
