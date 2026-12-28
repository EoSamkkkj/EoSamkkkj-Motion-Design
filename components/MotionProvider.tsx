"use client";

import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";

export default function MotionProvider({ children }: { children: ReactNode }) {
  // avisa o CSS que o JavaScript chegou e as animações podem assumir (ver "revela" em globals.css)
  useEffect(() => {
    document.documentElement.dataset.vivo = "";
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
