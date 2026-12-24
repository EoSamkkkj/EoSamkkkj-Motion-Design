"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Words from "@/components/Words";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

/** Abertura: os trabalhos correm no fundo, a tela inteira, e o texto fica na frente. */
export default function HeroSection() {
  const root = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, 1], reduce ? [1.12, 1.12] : [1.12, 1.4]);
  const lift = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-35%"]);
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
    <section id="inicio" ref={root} className="relative flex h-[100svh] min-h-[38rem] items-end overflow-hidden bg-noite text-white">
      <motion.div className="absolute inset-0" style={{ x, y, scale: zoom, rotate: -5 }} aria-hidden="true">
        <Wall className="hidden sm:block" file="parede" />
        <Wall className="sm:hidden" file="parede-m" />
      </motion.div>
      <div className="hero-scrim absolute inset-0" />

      <motion.div style={{ y: lift }} className="relative w-full px-5 pb-10 sm:px-8 sm:pb-14">
        <motion.div
          initial={{ y: -90, rotate: -24 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 170, damping: 10, delay: 0.1 }}
          className="w-20 sm:w-28"
        >
          <Image src="/logo/logo-white.png" alt="Sam, de chapéu" width={638} height={638} priority className="hat w-full" />
        </motion.div>
        <Words
          as="h1"
          onLoad
          text="Transformo ideias em movimento"
          className="mt-4 max-w-[11em] text-[clamp(3rem,8.4vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]"
        />
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 17, delay: 0.45 }}
          className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12"
        >
          <p className="max-w-lg text-lg font-medium leading-snug sm:text-xl">
            Sou o Sam, motion designer. Faço vídeos que prendem a atenção e fazem a sua marca ser entendida.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projetos" className="btn min-h-14 bg-white px-7 text-lg text-ink hover:bg-verde-light">
              Ver projetos
            </a>
            <a
              href={createWhatsAppLinkDefault(whatsappMessages.geral)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn min-h-14 bg-verde-dark px-7 text-lg text-white hover:bg-white hover:text-ink"
            >
              Falar comigo
            </a>
          </div>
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
