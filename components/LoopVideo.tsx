"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

/** Trecho mudo que só toca enquanto está na tela. */
export default function LoopVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useInView(ref, { margin: "120px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (visible && !reduce) el.play().catch(() => {});
    else el.pause();
  }, [visible, reduce, src]);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className={className} />;
}
