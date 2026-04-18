// ===============================
// 🖼️ Gallery.jsx
// ===============================
import { CONFIG } from "../config";

export default function Gallery() {
  return (
    <div className="grid grid-cols-2 gap-4 p-10">
      {CONFIG.media.images.map((img, i) => (
        <img key={i} src={img} className="rounded-xl hover:scale-105" />
      ))}
    </div>
  );
}
