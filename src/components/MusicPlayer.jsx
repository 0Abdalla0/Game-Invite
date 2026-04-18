// ===============================
// 🎵 MusicPlayer.jsx
// ===============================
import { useRef } from "react";
import { CONFIG } from "../config";

export default function MusicPlayer() {
  const audioRef = useRef();

  return (
    <div className="fixed bottom-4 right-4">
      <button onClick={() => audioRef.current.play()}>Play</button>
      <audio ref={audioRef} src={CONFIG.media.music} loop />
    </div>
  );
}
