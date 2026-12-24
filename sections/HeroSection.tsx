"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Chapeu from "@/components/Chapeu";
import TrocaPalavra from "@/components/TrocaPalavra";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

const sobe = (i: number) => ({
  initial: { y: 46, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { type: "spring", stiffness: 190, damping: 15, delay: 0.25 + i * 0.09 } as const,
});

/** Abertura: fundo branco, os trabalhos correndo clarinhos atrás e o Sam no centro. */
export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], reduce ? [1.12, 1.12] : [1.12, 1.4]);
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);
  const x = useSpring(0, { stiffness: 40, damping: 14 });
  const y = useSpring(0, { stiffness: 40, damping: 14 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      x.set((0.5 - e.clientX / window.innerWidth) * 50);
      y.set((0.5 - e.clientY / window.innerHeight) * 36);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  return (
    <section
      id="inicio"
      ref={root}
      className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-white px-5 pb-16 pt-[clamp(5rem,11svh,8rem)] text-center text-verde-deep sm:px-8"
    >
      <motion.div className="absolute inset-0 opacity-[0.2]" style={{ x, y, scale: zoom, rotate: -5 }} aria-hidden="true">
        <Wall className="hidden sm:block" file="parede" />
        <Wall className="sm:hidden" file="parede-m" />
      </motion.div>
      <div className="hero-luz absolute inset-0" />

      <motion.div style={{ y: lift }} className="relative flex w-full flex-col items-center">
        <Chapeu className="w-[clamp(6.5rem,20svh,13rem)]" pintura="verde-vivo" />

        <motion.p {...sobe(0)} className="mt-5 text-xl font-semibold tracking-tight sm:text-3xl">
          Eu sou o <strong className="font-extrabold text-verde">Sam</strong>, motion designer
        </motion.p>

        <h1
          aria-label="Transformo ideias em movimento"
          className="mt-4 text-[14vw] sm:text-[min(8.2vw,14.5svh,8rem)] font-extrabold leading-[1] tracking-[-0.045em]"
        >
          <motion.span aria-hidden="true" {...sobe(1)} className="block sm:whitespace-nowrap">
            Transformo <br className="sm:hidden" />
            <span className="text-verde">ideias</span> em
          </motion.span>
          <motion.span {...sobe(2)} className="block pb-[0.14em]">
            <TrocaPalavra palavras={["movimento", "atenção", "desejo", "vendas", "história"]} className="text-verde-dark" />
          </motion.span>
        </h1>

        <motion.p {...sobe(3)} className="mt-4 max-w-xl text-balance text-lg font-medium leading-snug sm:text-xl">
          Faço vídeos que <b className="font-extrabold text-verde-dark">prendem a atenção</b> e fazem a sua marca ser{" "}
          <b className="font-extrabold text-verde-dark">entendida</b>.
        </motion.p>

        <motion.div {...sobe(4)} className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#projetos" className="btn min-h-14 bg-verde-dark px-8 text-lg text-white hover:bg-verde-deep">
            Ver projetos
          </a>
          <a
            href={createWhatsAppLinkDefault(whatsappMessages.geral)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn min-h-14 bg-verde-light px-8 text-lg text-verde-deep hover:bg-verde-neon"
          >
            Falar comigo
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Wall({ file, className }: { file: string; className: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    // a versão que não é deste tamanho de tela nem começa a baixar
    if (!el || getComputedStyle(el).display === "none") return;
    el.src = `/loops/${file}.mp4`;
    if (!reduce) el.play().catch(() => {});
  }, [file, reduce]);
  return (
    <video ref={ref} poster="/loops/parede.webp" muted loop playsInline className={`${className} h-full w-full object-cover`} />
  );
}
