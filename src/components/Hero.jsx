// ===============================
// 🎮 Hero.jsx (FIXED)
// ===============================
import { motion } from "framer-motion";
import { CONFIG } from "../config";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center py-20"
    >
      <h1 className="text-5xl font-bold">
        {CONFIG?.event?.title || "Event Title"}
      </h1>
      <p className="mt-4">{CONFIG?.event?.subtitle || "Event Subtitle"}</p>
    </motion.section>
  );
}
