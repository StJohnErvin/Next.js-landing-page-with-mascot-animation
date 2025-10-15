"use client";
import { motion } from "framer-motion";
import { useSound } from "./providers";
export default function SoundToggle() {
  const { enabled, setEnabled } = useSound();
  return (
    <motion.button
      className="control-chip"
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.05 }}
      onClick={() => setEnabled(!enabled)}
      aria-label="Toggle sound"
    >
      {enabled ? "🔊 Sound on" : "🔇 Sound off"}
    </motion.button>
  );
}
