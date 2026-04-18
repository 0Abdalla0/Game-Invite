import { useState, useEffect } from "react";

export default function CinematicIntro({ onStart }) {
  const [text, setText] = useState("");
  const fullText = "Initializing system... Welcome Agent.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">
      <p className="text-green-400 font-mono">{text}</p>
      <button
        onClick={onStart}
        className="mt-6 px-6 py-2 border border-green-400"
      >
        ENTER MISSION
      </button>
    </div>
  );
}
