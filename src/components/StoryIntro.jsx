import { useState } from "react";

export default function StoryIntro() {
  const [started, setStarted] = useState(false);

  if (started) return null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black z-50">
      <p className="mb-6 text-lg animate-pulse">
        You have been selected for a mission...
      </p>
      <button
        onClick={() => setStarted(true)}
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-300"
      >
        Start Game
      </button>
    </div>
  );
}
