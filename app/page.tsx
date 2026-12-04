"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import DepartureBoard from "@/components/DepartureBoard";
import Projects from "@/components/Projects";
import Itinerary from "@/components/Itinerary";
import Stack from "@/components/Stack";
import Interests from "@/components/Interests";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <DepartureBoard />
        <Projects />
        <Itinerary />
        <Stack />
        <Interests />
        <Certifications />
      </main>
      <Contact />
    </>
  );
}
