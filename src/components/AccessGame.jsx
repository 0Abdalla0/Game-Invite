import { useState, useEffect } from "react";

export default function AccessGame({ onUnlock }) {
  const [target, setTarget] = useState({ x: 50, y: 50 });
  const [hits, setHits] = useState(0);

  // Move target randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setTarget({
        x: Math.random() * 80,
        y: Math.random() * 80,
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Unlock after 5 hits
  useEffect(() => {
    if (hits >= 5) {
      setTimeout(() => onUnlock(), 500);
    }
  }, [hits, onUnlock]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center text-white z-50">
      <h1 className="text-3xl mb-6">🎮 Hack the System</h1>
      <p className="mb-4">Hit the moving target 5 times</p>

      <div className="relative w-[300px] h-[300px] border border-cyan-400">
        <div
          onClick={() => setHits(hits + 1)}
          className="absolute w-10 h-10 bg-cyan-400 rounded-full cursor-pointer hover:scale-110 transition"
          style={{
            left: `${target.x}%`,
            top: `${target.y}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      <p className="mt-4">Hits: {hits} / 5</p>
    </div>
  );
}
