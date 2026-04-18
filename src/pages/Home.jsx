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
import AccessGame from "../components/AccessGame";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [progress, setProgress] = useState(0);

  // 🎮 Scroll → XP Progress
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
      {/* 🎬 STEP 1: Cinematic Intro */}
      {!started && <CinematicIntro onStart={() => setStarted(true)} />}

      {/* 🎮 STEP 2: Game AFTER intro */}
      {started && !unlocked && (
        <AccessGame onUnlock={() => setUnlocked(true)} />
      )}

      {/* 🚀 STEP 3: Main Experience */}
      {unlocked && (
        <>
          {/* 🌌 3D Background */}
          <ThreeScene />

          {/* 🎮 Game UI */}
          <GameUI progress={progress} />

          {/* 🎯 Main Content */}
          <main className="relative z-10">
            <section className="min-h-screen flex items-center justify-center">
              <Hero />
            </section>

            <section className="min-h-screen flex items-center justify-center">
              <Countdown />
            </section>

            <section className="min-h-screen flex items-center justify-center">
              <Details />
            </section>

            <section className="min-h-screen flex items-center justify-center">
              <Gallery />
            </section>

            <section className="min-h-screen flex items-center justify-center px-4">
              <div className="w-full max-w-4xl">
                <Map />
              </div>
            </section>

            <section className="min-h-screen flex items-center justify-center">
              <RSVP />
            </section>
          </main>
        </>
      )}
    </div>
  );
}
