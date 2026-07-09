"use client";

import { useState } from "react";
import HeroSection from "@/components/Herosection";
import VehicleCategoriesSlider from "@/components/VehicleCategoriesSlider";
import FleetShowcase from "@/components/FleetShowcase";
import AuthModal from "@/components/AuthModal";

export default function PublicHome() {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <HeroSection onAuthRequired={() => setAuthOpen(true)} />
      <VehicleCategoriesSlider />
      <FleetShowcase />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
      />
    </>
  );
}
