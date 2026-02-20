"use client";

import Hero from "@/components/home/Hero";
import DiscoverFundraisers from "@/components/home/DiscoverFundraisers";
import HowTaakuloWorks from "@/components/home/HowTaakuloWorks";
import DonateWith from "@/components/home/DonateWith";

export default function V2HomePage() {
  return (
    <>
      <Hero />

      <div className="mt-14">
        <DiscoverFundraisers />
      </div>

      {/* HowTaakuloWorks already has full-width section inside itself */}
      <HowTaakuloWorks />

      <div className="py-16">
        <DonateWith />
      </div>
    </>
  );
}
