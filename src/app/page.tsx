"use client";

import { useState } from "react";
import { Navbar } from "@/src/components/layout/Navbar";
import { Hero } from "@/src/components/sections/Hero";
import { FeaturedRituals } from "@/src/components/sections/FeaturedRituals";
import { ServicesGrid } from "@/src/components/sections/ServicesGrid";
import { BookingDrawer } from "@/src/components/booking/BookingDrawer";
import { AboutSection } from "@/src/components/sections/AboutSection";
import { SkincareHabitsGrid } from "@/src/components/sections/GallerySection";
import { Footer } from "@/src/components/layout/Footer";

export default function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedRitualId, setSelectedRitualId] = useState<string | null>(null);

  const openBooking = (ritualId?: string) => {
    setSelectedRitualId(ritualId ?? null);
    setDrawerOpen(true);
  };

  return (
    <main className="relative flex min-h-screen flex-col bg-[#FAF6F3]">
      <Navbar onBookClick={() => openBooking()} />
      <Hero onBookClick={() => openBooking()} />
      <FeaturedRituals />
      <ServicesGrid />
      <AboutSection />
      <SkincareHabitsGrid />
      <Footer onBookClick={() => openBooking()} />
      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        initialRitualId={selectedRitualId}
      />
    </main>
  );
}
