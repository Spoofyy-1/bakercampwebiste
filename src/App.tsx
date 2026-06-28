import React from "react";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { BrrrrOverview } from "@/components/sections/BrrrrOverview";
import { PropertySpotlight } from "@/components/sections/PropertySpotlight";
import { LocationBreak } from "@/components/sections/LocationBreak";
import { InteractiveMap } from "@/components/sections/InteractiveMap";
import { RehabKitchen } from "@/components/sections/RehabKitchen";
import { MethodComparison } from "@/components/sections/MethodComparison";
import { Financials } from "@/components/sections/Financials";
import { Footer } from "@/components/sections/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-warm-parchment font-modernera antialiased">
      <Header />
      <main>
        <Hero />
        <BrrrrOverview />
        <PropertySpotlight />
        <LocationBreak />
        <InteractiveMap />
        <RehabKitchen />
        <MethodComparison />
        <Financials />
      </main>
      <Footer />
    </div>
  );
}
