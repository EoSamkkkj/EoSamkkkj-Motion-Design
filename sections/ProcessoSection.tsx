"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Check } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import Words from "@/components/Words";
import { processSteps } from "@/data/tools";
import { cn } from "@/lib/utils";

const bounce = { type: "spring", stiffness: 220, damping: 16 } as const;
const quadros = ["capas/1228914134", "cenas/rine-2", "capas/1228913340", "cenas/vertex-1", "cenas/conectar-1", "capas/1242502512"];

/**
 * A mesma tela passa pelas cinco etapas enquanto a página rola: conversa,
 * rascunho, animação, som e vídeo pronto.
 */
export default function ProcessoSection() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(Math.min(4, Math.max(0, Math.floor(v * 5)))));

  const irPara = (i: number) => {
    const el = root.current;
    if (el) window.scrollTo({ top: el.offsetTop + ((i + 0.5) / 5) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section id="processo" ref={root} className="h-[420svh] bg-noite text-white">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-20 sm:px-8 lg:pb-10 lg:pt-24">
        <Words text="Como eu trabalho" className="title" />
        <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-6 pt-6 lg:grid-cols-2 lg:grid-rows-1 lg:gap-12">
          <div className="flex min-h-0 items-center justify-center lg:order-2">
            <motion.div
              animate={{ rotate: [-2, 2.5, -1.5, 2, 0][step], scale: [0.96, 1, 1, 1, 1.04][step] }}
              transition={bounce}
              className="relative aspect-[9/16] h-full max-h-[40rem] overflow-hidden rounded-[2rem] bg-verde-light text-ink"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={step}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 180, damping: 21 }}
                  className="absolute inset-0"
                >
                  <Etapa step={step} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <ol className="flex flex-col justify-center gap-1 lg:gap-3">
            {processSteps.map((s, i) => {
              const on = i === step;
              return (
                <li key={s.title}>
                  <button type="button" onClick={() => irPara(i)} aria-current={on ? "step" : undefined} className="block w-full text-left">
                    <motion.span
                      animate={{ x: on ? 0 : 0, opacity: on ? 1 : 0.55 }}
                      className={cn(
                        "block origin-left font-extrabold leading-none tracking-[-0.045em] transition-[font-size,color] duration-500 ease-bounce",
                        on ? "text-4xl text-verde-neon sm:text-6xl lg:text-8xl" : "text-xl sm:text-3xl lg:text-4xl"
                      )}
                    >
                      {s.title}
                    </motion.span>
                    <motion.span
                      initial={false}
                      animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                      transition={{ type: "spring", stiffness: 220, damping: 24 }}
                      className="block max-w-lg overflow-hidden"
                    >
                      <span className="block py-2 text-lg leading-snug lg:py-4 lg:text-xl">{s.description}</span>
                    </motion.span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Etapa({ step }: { step: number }) {
  if (step === 0)
    return (
      <div className="flex h-full flex-col justify-end gap-3 bg-verde-light p-[7%] text-[clamp(0.85rem,1.9svh,1.15rem)] font-medium leading-snug">
        {["Oi, Sam! Quero um vídeo para lançar meu produto.", "Boa! Quem compra de você?", "Gente que chega cansada do trabalho.", "Já imaginei a primeira cena."].map((t, i) => (
          <motion.p
            key={t}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ ...bounce, delay: 0.25 + i * 0.32 }}
            className={cn(
              "max-w-[84%] rounded-2xl px-4 py-3",
              i % 2 ? "origin-bottom-right self-end bg-verde-dark text-white" : "origin-bottom-left self-start bg-white"
            )}
          >
            {t}
          </motion.p>
        ))}
      </div>
    );
  if (step === 1)
    return (
      <div className="grid h-full grid-cols-2 grid-rows-3 gap-[4%] bg-white p-[7%]">
        {quadros.map((q, i) => (
          <motion.div
            key={q}
            initial={{ scale: 0, rotate: i % 2 ? 30 : -30 }}
            animate={{ scale: 1, rotate: [-3, 2, 3, -2, -2, 3][i] }}
            transition={{ ...bounce, delay: 0.2 + i * 0.09 }}
            className="overflow-hidden rounded-xl bg-cloud"
          >
            <img src={`/${q}.webp`} alt="" className="h-full w-full object-cover grayscale" />
          </motion.div>
        ))}
      </div>
    );
  if (step === 2)
    return (
      <div className="relative h-full">
        <LoopVideo src="/loops/melatonina.mp4" poster="/capas/1228913340.webp" className="h-full w-full object-cover" />
        <div className="absolute inset-x-[6%] bottom-[5%] flex flex-col gap-2 rounded-2xl bg-noite p-[5%]">
          {[
            [8, 44, 78],
            [20, 58, 90],
            [4, 34, 66],
          ].map((keys, r) => (
            <div key={r} className="relative h-4 rounded-full bg-white/15">
              {keys.map((k, i) => (
                <motion.span
                  key={k}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ ...bounce, delay: 0.5 + (r + i) * 0.1 }}
                  style={{ left: `${k}%`, rotate: 45 }}
                  className="absolute top-0.5 h-3 w-3 rounded-[3px] bg-verde-neon"
                />
              ))}
            </div>
          ))}
          <motion.span
            aria-hidden="true"
            className="absolute inset-y-2 w-1 rounded-full bg-white"
            animate={{ left: ["6%", "94%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>
    );
  if (step === 3)
    return (
      <div className="flex h-full items-center justify-center gap-[2.4%] bg-verde px-[8%]">
        {Array.from({ length: 15 }, (_, i) => (
          <motion.span
            key={i}
            className="h-[46%] flex-1 rounded-full bg-white"
            animate={{ scaleY: [0.15, 0.4 + ((i * 37) % 60) / 100, 0.25, 0.3 + ((i * 53) % 70) / 100, 0.15] }}
            transition={{ duration: 1.3 + ((i * 7) % 5) / 10, repeat: Infinity, ease: "easeInOut", delay: (i % 5) * 0.07 }}
          />
        ))}
      </div>
    );
  return (
    <div className="relative h-full">
      <LoopVideo src="/loops/reload.mp4" poster="/capas/1228914134.webp" className="h-full w-full object-cover" />
      <motion.span
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 12, delay: 0.45 }}
        className="absolute bottom-[7%] right-[9%] flex aspect-square w-[28%] items-center justify-center rounded-full bg-verde-dark text-white"
      >
        <Check strokeWidth={3.5} className="h-1/2 w-1/2" />
      </motion.span>
    </div>
  );
}
