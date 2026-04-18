// ===============================
// ⏳ Countdown.jsx
// ===============================
import { useEffect, useState } from "react";
import { CONFIG } from "../config";

export default function Countdown() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(CONFIG.event.date) - new Date();
      setTime(diff);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center py-10">
      <h2 className="text-2xl">Countdown</h2>
      <p>{Math.floor(time / 1000)} seconds</p>
    </div>
  );
}
