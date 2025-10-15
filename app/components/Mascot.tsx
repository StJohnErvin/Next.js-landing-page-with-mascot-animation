"use client";
import { motion, useAnimationControls } from "framer-motion";
import { useEffect, useState } from "react";
import { useSound } from "./providers";

const STANDING = "/Standing.svg";
const TONGUE_STANDING = "/Standing_with_tongue_out.svg";
const SITTING = "/Sitting.svg";
const SITTING_TONGUE = "/Sitting_with_tongue_out.svg";

const variants = {
  idle: {
    y: [0, -5, 0],
    opacity: 1,
    transition: {
      y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
    }
  },
  hover: {
    scale: 1.05,
    y: -10,
    transition: { duration: 0.3 }
  },
  typing: {
    y: [0, -3, 0],
    transition: {
      y: { repeat: Infinity, duration: 0.5, ease: "easeInOut" }
    }
  },
  anticipate: {
    scale: 0.95,
    y: 5,
    transition: { duration: 0.2 }
  },
  hop: {
    y: [-20, 0],
    transition: { duration: 0.4, ease: "backOut" }
  },
  tongue: {
    scale: 1.05,
    transition: { duration: 0.2 }
  },
  sit: {
    y: 0,
    scale: 1,
    transition: { duration: 0.3 }
  },
  error: {
    x: [0, -5, 5, -5, 5, 0],
    transition: { duration: 0.5 }
  }
};

export default function Mascot({
  state,
}: {
  state: "idle" | "hover" | "typing" | "success" | "error";
}) {
  const controls = useAnimationControls();
  const { playBoop } = useSound();
  const [currentImage, setCurrentImage] = useState(STANDING);

  useEffect(() => {
    (async () => {
      if (state === "idle") {
        setCurrentImage(STANDING);
        controls.start("idle");
      } else if (state === "hover") {
        playBoop();
        setCurrentImage(TONGUE_STANDING);
        controls.start("hover");
      } else if (state === "typing") {
        setCurrentImage(STANDING);
        controls.start("typing");
      } else if (state === "success") {
        playBoop();
        setCurrentImage(STANDING);
        await controls.start("anticipate");
        setCurrentImage(TONGUE_STANDING);
        await controls.start("hop");
        await controls.start("tongue");
        setCurrentImage(SITTING_TONGUE);
        await controls.start("sit");
      } else if (state === "error") {
        setCurrentImage(SITTING);
        controls.start("error");
      }
    })();
  }, [state, controls, playBoop]);

  const ease = [0.22, 1, 0.36, 1];

  return (
    <div className="mascot-wrap">
      <div className="bg-blur" />
      <motion.img
        src={currentImage}
        alt="Dog mascot"
        style={{ width: 360, height: "auto" }}
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={controls}
        variants={variants}
        transition={{ duration: 0.45, ease }}
      />
      <div style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}>
        <img src={TONGUE_STANDING} alt="" />
        <img src={SITTING} alt="" />
        <img src={SITTING_TONGUE} alt="" />
      </div>
    </div>
  );
}
