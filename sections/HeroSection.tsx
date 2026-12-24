"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Side = "motion" | "ia";

// alterna um lado e o outro; trechos mudos em public/hero
const clips: { file: string; side: Side }[] = [
  { file: "i1", side: "ia" },
  { file: "m2", side: "motion" },
  { file: "i3", side: "ia" },
  { file: "m1", side: "motion" },
  { file: "i2", side: "ia" },
  { file: "m3", side: "motion" },
];

const pop = { type: "spring", stiffness: 200, damping: 16 } as const;

/**
 * A tela 9:16 fica parada no meio e só o que passa dentro dela muda: de um
 * lado o motion do Sam, do outro a IA da Nozyx. Passar o mouse (ou tocar) em
 * um lado puxa um vídeo daquele tipo.
 */
export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const clip = clips[index];

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (reduce) el.pause();
    else el.play().catch(() => {});
  }, [index, reduce]);

  const pull = (side: Side) =>
    setIndex((i) => {
      if (clips[i].side === side) return i;
      return (i + 1) % clips.length;
    });

  const half = "relative flex min-h-0 flex-col px-5 py-6 sm:px-8 sm:py-10 lg:justify-end";
  const word = "block font-extrabold leading-[0.85] tracking-[-0.045em] [word-spacing:0.08em] text-[clamp(4rem,21vw,7rem)] lg:text-[min(9.6vw,19dvh)]";
  const text = "max-w-[17rem] text-base font-medium leading-snug sm:max-w-xs lg:text-lg";

  return (
    <section
      id="inicio"
      className="relative grid h-[calc(100dvh-4rem)] max-h-[60rem] min-h-[39rem] grid-rows-2 overflow-hidden text-white lg:grid-cols-2 lg:grid-rows-1"
    >
        <div className={cn(half, "justify-start bg-ink")} onMouseEnter={() => pull("motion")}>
          <motion.h1 className={cn(word, "self-start")} initial={{ y: 40 }} animate={{ y: 0 }} transition={pop}>
            Motion<span className="sr-only"> design e vídeos com IA</span>
          </motion.h1>
          <p className={cn(text, "mt-3 lg:mt-6")}>Animado por mim, cena por cena, do storyboard ao som.</p>
          <a href="#motion" className="btn mt-6 hidden self-start bg-white text-ink hover:bg-brand-soft lg:inline-flex">
            Ver motion
          </a>
        </div>
        <div
          className={cn(half, "items-end justify-end bg-brand text-right")}
          onMouseEnter={() => pull("ia")}
        >
          <motion.p
            aria-hidden="true"
            className={cn(word, "self-end")}
            initial={{ y: 40 }}
            animate={{ y: 0 }}
            transition={{ ...pop, delay: 0.08 }}
          >
            e IA
          </motion.p>
          <p className={cn(text, "mt-3 lg:mt-6")}>Vídeos com inteligência artificial, pela Nozyx, minha agência.</p>
          <a href="#ia" className="btn mt-6 hidden self-end bg-white text-ink hover:bg-ink hover:text-white lg:inline-flex">
            Ver vídeos com IA
          </a>
        </div>

      <motion.a
        href={clip.side === "ia" ? "#ia" : "#motion"}
        aria-label={clip.side === "ia" ? "Ver os vídeos com IA" : "Ver os motions"}
        className="absolute left-1/2 top-1/2 block aspect-[9/16] h-[44%] overflow-hidden rounded-[1.75rem] bg-black border-[8px] border-white lg:h-[84%] lg:max-w-[27vw]"
        style={{ x: "-50%", y: "-50%" }}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.03 }}
        transition={{ ...pop, delay: 0.16 }}
      >
        <video
          key={clip.file}
          ref={video}
          src={`/hero/${clip.file}.mp4`}
          poster={`/hero/${clip.file}.webp`}
          muted
          autoPlay
          playsInline
          onEnded={() => setIndex((i) => (i + 1) % clips.length)}
          onError={() => setIndex((i) => (i + 1) % clips.length)}
          className="h-full w-full object-cover"
        />
      </motion.a>
    </section>
  );
}
