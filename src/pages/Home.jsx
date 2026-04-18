import { useState, useEffect } from "react";

import CinematicIntro from "../components/CinematicIntro";
import ThreeScene from "../components/ThreeScene";
import GameUI from "../components/GameUI";
import Hero from "../components/Hero";
import Countdown from "../components/Countdown";
import Details from "../components/Details";
import Gallery from "../components/Gallery";
import Map from "../components/Map";
import RSVP from "../components/RSVP";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  // 🎮 Scroll → XP Progress System
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const percent = (scrollTop / height) * 100;
      setProgress(Math.min(percent, 100));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="bg-background text-white font-game">
      {/* 🎬 Intro Screen */}
      {!started && <CinematicIntro onStart={() => setStarted(true)} />}

      {/* 🌌 3D Background */}
      <ThreeScene />

      {/* 🎮 Game UI */}
      <GameUI progress={progress} />

      {/* 🎯 Main Content */}
      <main className="relative z-10">
        {/* 🎮 Level 1 */}
        <section className="min-h-screen flex items-center justify-center">
          <Hero />
        </section>

        {/* 🎮 Level 2 */}
        <section className="min-h-screen flex items-center justify-center">
          <Countdown />
        </section>

        {/* 🎮 Level 3 */}
        <section className="min-h-screen flex items-center justify-center">
          <Details />
        </section>

        {/* 🎮 Level 4 */}
        <section className="min-h-screen flex items-center justify-center">
          <Gallery />
        </section>

        {/* 🎮 Level 5 */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="w-full max-w-4xl">
            <Map />
          </div>
        </section>

        {/* 🎮 Final Boss (RSVP 😄) */}
        <section className="min-h-screen flex items-center justify-center">
          <RSVP />
        </section>
      </main>
    </div>
  );
}