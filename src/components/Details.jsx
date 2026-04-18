// ===============================
// 📍 Details.jsx
// ===============================
import { CONFIG } from "../config";

export default function Details() {
  return (
    <div className="text-center py-10">
      <h2>Event Details</h2>
      <p>{CONFIG.event.date}</p>
      <a href={CONFIG.event.location}>Open Map</a>
    </div>
  );
}
