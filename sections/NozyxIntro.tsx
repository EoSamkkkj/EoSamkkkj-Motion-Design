"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

const LETRAS = ["N", "o", "z", "y", "x"];

/**
 * A virada: o verde do Sam esfria até o azul enquanto as três peças do N
 * voam e se encaixam. Tudo preso à rolagem, com mola para dar o quique.
 */
export default function NozyxIntro() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 130, damping: 20, mass: 0.6 });

  const fundo = useTransform(scrollYProgress, [0, 0.16, 0.36, 0.56], ["#06150D", "#0A3B34", "#0F4F9E", "#1F6AEC"]);
  const fraseY = useTransform(p, [0, 0.12, 0.17, 0.27], [0, 0, 0, -320]);
  const fraseO = useTransform(scrollYProgress, [0.19, 0.26], [1, 0]);

  const esqY = useTransform(p, [0.1, 0.36], [150, 0]);
  const dirY = useTransform(p, [0.14, 0.4], [-150, 0]);
  const diagX = useTransform(p, [0.2, 0.46], [-170, 0]);
  const giro = useTransform(p, [0.14, 0.5], [-60, 0]);
  const marca = useTransform(p, [0.14, 0.44, 0.52, 0.62], [2.2, 1.15, 1.15, 1]);
  const sobe = useTransform(p, [0.52, 0.64], ["0vh", "-13vh"]);

  if (reduce)
    return (
      <section id="nozyx" className="flex min-h-[70svh] flex-col items-center justify-center gap-6 bg-brand py-24 text-center text-white">
        <Marca className="h-40 w-40" />
        <h2 className="title">Nozyx</h2>
        <p className="text-xl font-medium">Minha agência de vídeos rápidos.</p>
      </section>
    );

  return (
    <motion.section id="nozyx" ref={root} style={{ backgroundColor: fundo }} className="h-[340svh] text-white">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.p
          style={{ y: fraseY, opacity: fraseO }}
          className="absolute max-w-[13em] text-balance px-5 text-center text-4xl font-extrabold leading-[1] tracking-[-0.045em] sm:text-7xl"
        >
          E quando o orçamento é menor?
        </motion.p>

        <motion.div style={{ scale: marca, rotate: giro, y: sobe }} className="absolute">
          <svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor" className="h-[min(34svh,52vw)] max-h-80 w-auto overflow-visible">
            <motion.path style={{ y: esqY }} d="M0 12 L26 50 L26 100 L0 100 Z" />
            <motion.path style={{ y: dirY }} d="M74 0 L100 0 L100 88 L74 50 Z" />
            <motion.path style={{ x: diagX, y: diagX }} d="M0 0 L30 0 L100 100 L70 100 Z" />
          </svg>
        </motion.div>

        <div className="absolute top-[63%] px-5 text-center">
          <h2 aria-label="Nozyx" className="flex justify-center text-[min(17svh,23vw,11rem)] font-extrabold leading-none tracking-[-0.055em]">
            {LETRAS.map((l, i) => (
              <Letra key={i} p={p} i={i}>
                {l}
              </Letra>
            ))}
          </h2>
          <Legenda p={p} />
        </div>
      </div>
    </motion.section>
  );
}

type P = ReturnType<typeof useSpring>;

function Letra({ p, i, children }: { p: P; i: number; children: string }) {
  const de = 0.55 + i * 0.02;
  const y = useTransform(p, [de, de + 0.06, de + 0.09], [420, -26, 0]);
  const rotate = useTransform(p, [de, de + 0.06, de + 0.09], [30, -6, 0]);
  const opacity = useTransform(p, [de, de + 0.02], [0, 1]);
  return (
    <motion.span aria-hidden="true" style={{ y, rotate, opacity }} className="inline-block">
      {children}
    </motion.span>
  );
}

function Legenda({ p }: { p: P }) {
  const opacity = useTransform(p, [0.7, 0.76], [0, 1]);
  const y = useTransform(p, [0.7, 0.78], [40, 0]);
  return (
    <motion.p style={{ opacity, y }} className="mx-auto mt-5 max-w-[20rem] text-lg font-medium sm:max-w-none sm:text-2xl">
      Minha agência de vídeos rápidos, para quem quer investir pouco e aparecer bem.
    </motion.p>
  );
}

function Marca({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" fill="currentColor" className={className}>
      <path d="M0 12 L26 50 L26 100 L0 100 Z M74 0 L100 0 L100 88 L74 50 Z M0 0 L30 0 L100 100 L70 100 Z" />
    </svg>
  );
}
