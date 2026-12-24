"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Rise from "@/components/Rise";
import Words from "@/components/Words";
import { tools } from "@/data/tools";

export default function SobreSection() {
  const card = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), { stiffness: 160, damping: 12 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), { stiffness: 160, damping: 12 });

  return (
    <section id="sobre" className="overflow-hidden bg-verde-dark px-5 py-20 text-white sm:px-8 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          ref={card}
          onPointerMove={(e) => {
            const r = card.current!.getBoundingClientRect();
            px.set((e.clientX - r.left) / r.width - 0.5);
            py.set((e.clientY - r.top) / r.height - 0.5);
          }}
          onPointerLeave={() => {
            px.set(0);
            py.set(0);
          }}
          initial={{ scale: 0.7, rotate: -8 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ type: "spring", stiffness: 140, damping: 12 }}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          className="relative flex aspect-square items-center justify-center rounded-[2.5rem] bg-verde"
        >
          <Image src="/logo/logo-white.png" alt="Logo do Sam: um rosto de chapéu" width={638} height={638} className="hat w-[72%]" />
        </motion.div>

        <div>
          <Words text="Quem sou eu" className="title" />
          <Rise delay={0.1} className="mt-6 flex max-w-xl flex-col gap-5 text-lg leading-relaxed sm:text-xl">
            <p>
              Sou o Sam, motion designer com mais de 4 anos de mercado. Não quero que o vídeo seja só bonito: ele precisa
              comunicar e segurar quem está assistindo.
            </p>
            <p>Quem conversa com você, quem desenha e quem anima sou eu. Do primeiro rascunho ao último efeito sonoro.</p>
          </Rise>
        </div>
      </div>

      <div className="mt-20 lg:mt-32">
        <Words text="O que eu uso" className="title" />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {tools.map((t, i) => (
            <li key={t.id}>
              <Rise delay={i * 0.09} className="h-full">
                <motion.div
                  whileHover="hover"
                  className="flex h-full flex-col gap-8 rounded-3xl bg-noite p-7 lg:p-9"
                >
                  <motion.span
                    variants={{ hover: { rotate: [0, -14, 10, 0], scale: 1.15 } }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2.8 + i * 0.4, repeat: Infinity, ease: "easeInOut", rotate: { duration: 0.5 }, scale: { type: "spring", stiffness: 300, damping: 12 } }}
                    className="block h-20 w-20"
                  >
                    <Image src={`/tools/${t.id}.png`} alt="" width={160} height={160} className="h-full w-full object-contain" />
                  </motion.span>
                  <span>
                    <span className="block text-3xl font-extrabold tracking-tight">{t.title}</span>
                    <span className="mt-2 block text-lg leading-snug">{t.description}</span>
                  </span>
                </motion.div>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
