"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Check, Play } from "lucide-react";
import Rise from "@/components/Rise";
import Words from "@/components/Words";

const passos = [
  ["Conversa", "Você conta o objetivo, o público e onde o vídeo vai rodar."],
  ["Roteiro e estilo", "A gente define a mensagem, as referências e o visual de cada cena."],
  ["Animação", "Tudo ganha vida, e você revisa antes da versão final."],
  ["Entrega", "O arquivo sai no formato certo para o anúncio, o Reels ou o Stories."],
];

export default function NozyxSobre() {
  return (
    <section id="o-que-e-a-nozyx" className="overflow-hidden bg-brand px-5 pb-20 pt-24 text-white sm:px-8 lg:pb-32">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <Words text="Vídeo bom não precisa ser caro" className="title" />
        <Rise delay={0.1} className="flex max-w-xl flex-col gap-5 text-lg leading-relaxed sm:text-xl">
          <p>
            A Nozyx é a minha agência de motion para o dia a dia: vídeos curtos, com movimento suave e acabamento de gente
            grande.
          </p>
          <p>
            Ela existe para a empresa que está começando a anunciar, para o negócio de bairro e para quem precisa de vídeo
            toda semana. Você investe menos e continua com um vídeo que dá orgulho de postar.
          </p>
        </Rise>
      </div>

      <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3">
        <Bloco titulo="Rápido" texto="Um processo enxuto, sem idas e vindas. Seu vídeo sai enquanto a promoção ainda está valendo." delay={0} className="bg-noite-azul">
          <Corrida />
        </Bloco>
        <Bloco titulo="Suave" texto="Nada aparece seco na tela. Cada elemento acelera, passa um pouquinho e assenta." delay={0.09} className="bg-white text-ink">
          <Curva />
        </Bloco>
        <Bloco titulo="Cabe no bolso" texto="Custo-benefício para quem quer vender mais sem apostar tudo em um vídeo só." delay={0.18} className="bg-brand-soft text-ink">
          <Moeda />
        </Bloco>
      </div>

      <div className="mt-20 lg:mt-32">
        <Words text="Como a Nozyx funciona" className="title" />
        <div className="relative mt-12">
          <motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-5 hidden h-2 origin-left rounded-full bg-white lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {passos.map(([t, d], i) => (
              <li key={t}>
                <motion.span
                  aria-hidden="true"
                  className="relative hidden h-12 w-12 items-center justify-center rounded-full bg-white text-brand lg:flex"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.25 + i * 0.22 }}
                >
                  {i === passos.length - 1 ? <Play size={20} className="ml-0.5 fill-current" /> : <Check size={22} strokeWidth={3.5} />}
                </motion.span>
                <Rise delay={0.2 + i * 0.12}>
                  <h3 className="text-3xl font-extrabold tracking-tight lg:mt-6">{t}</h3>
                  <p className="mt-2 max-w-xs text-lg leading-snug">{d}</p>
                </Rise>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Bloco({ titulo, texto, delay, className, children }: { titulo: string; texto: string; delay: number; className: string; children: ReactNode }) {
  return (
    <Rise delay={delay} className="h-full">
      <motion.div
        whileHover={{ y: -10, rotate: -1 }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        className={`flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-7 lg:p-9 ${className}`}
      >
        <div className="flex h-44 items-center">{children}</div>
        <div>
          <h3 className="text-5xl font-extrabold leading-none tracking-[-0.045em]">{titulo}</h3>
          <p className="mt-4 text-lg leading-snug">{texto}</p>
        </div>
      </motion.div>
    </Rise>
  );
}

/** Três camadas na linha do tempo: a de cima chega primeiro. */
function Corrida() {
  return (
    <div className="flex w-full flex-col gap-4" aria-hidden="true">
      {[
        ["#FFFFFF", 0.9],
        ["#9CCBFF", 1.7],
        ["#1F6AEC", 2.6],
      ].map(([c, d]) => (
        <div key={c as string} className="h-9 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: c as string }}
            animate={{ x: ["-100%", "0%", "0%", "101%"] }}
            transition={{ duration: 4.4, times: [0, (d as number) / 4.4, 0.8, 1], repeat: Infinity, ease: [0.34, 1.2, 0.64, 1] }}
          />
        </div>
      ))}
    </div>
  );
}

/** A curva de animação que o motion designer ajusta, com a bola obedecendo. */
function Curva() {
  return (
    <div className="flex h-full w-full items-center gap-6" aria-hidden="true">
      <svg viewBox="0 0 160 160" className="h-full w-auto overflow-visible">
        <motion.path
          d="M8 152 C60 152 44 -14 96 12 C116 22 126 20 152 20"
          fill="none"
          stroke="#1F6AEC"
          strokeWidth="11"
          strokeLinecap="round"
          animate={{ pathLength: [0, 1, 1] }}
          transition={{ duration: 3, times: [0, 0.5, 1], repeat: Infinity, ease: "easeInOut" }}
        />
        <circle cx="8" cy="152" r="11" fill="#1F2430" />
        <circle cx="152" cy="20" r="11" fill="#1F2430" />
      </svg>
      <div className="relative h-full flex-1">
        <motion.span
          className="absolute bottom-0 left-1/2 -ml-8 h-16 w-16 rounded-full bg-brand"
          animate={{ y: [0, -124, -104, -112, -112, 0], scaleY: [0.82, 1.14, 1, 1, 1, 0.82] }}
          transition={{ duration: 3, times: [0, 0.32, 0.42, 0.5, 0.8, 1], repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

/** Uma moeda pequena vira uma tela grande tocando. */
function Moeda() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <motion.span
        className="absolute left-0 top-1/2 -mt-8 flex h-16 w-16 items-center justify-center rounded-full bg-ink text-xl font-extrabold text-white"
        animate={{ x: [0, 90, 0], rotate: [0, 360, 0], scale: [1, 0.5, 1] }}
        transition={{ duration: 4, times: [0, 0.4, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        R$
      </motion.span>
      <motion.span
        className="absolute right-[12%] top-0 flex aspect-[9/16] h-full items-center justify-center rounded-2xl bg-brand text-white"
        animate={{ scale: [0.55, 1.12, 1, 1, 0.55], rotate: [-10, 4, 0, 0, -10] }}
        transition={{ duration: 4, times: [0, 0.5, 0.6, 0.86, 1], repeat: Infinity, ease: "easeInOut" }}
      >
        <Play className="ml-1 h-9 w-9 fill-current" />
      </motion.span>
    </div>
  );
}
