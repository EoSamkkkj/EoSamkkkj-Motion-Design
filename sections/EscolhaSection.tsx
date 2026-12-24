"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import NozyxMark from "@/components/NozyxMark";
import PedidoForm, { type Kind } from "@/components/PedidoForm";
import Rise from "@/components/Rise";
import Words from "@/components/Words";
import type { FaqItem } from "@/lib/content-types";
import { cn } from "@/lib/utils";

const lados = [
  {
    kind: "motion" as Kind,
    nome: "Motion exclusivo",
    texto: "Feito do zero para a sua marca, com storyboard aprovado e som desenhado. Para lançamento, campanha e vídeo que precisa marcar.",
    cor: "bg-verde-dark",
  },
  {
    kind: "nozyx" as Kind,
    nome: "Vídeo da Nozyx",
    texto: "Mais rápido e mais em conta, com a mesma direção. Para promoção, anúncio da semana e quem está começando.",
    cor: "bg-brand",
  },
];

/** O pedido: escolher o lado já preenche a frase que vai para o WhatsApp. */
export default function EscolhaSection({ faq }: { faq: FaqItem[] }) {
  const [kind, setKind] = useState<Kind>("motion");
  const verde = kind === "motion";

  return (
    <>
      <section id="orcamento" className="overflow-hidden bg-noite-azul px-5 py-20 text-white sm:px-8 lg:py-32">
        <Words text="Qual combina com você?" className="title" />
        <div className="mt-10 flex flex-col gap-4 lg:mt-14 lg:h-[26rem] lg:flex-row">
          {lados.map((l) => {
            const on = kind === l.kind;
            return (
              <motion.button
                key={l.kind}
                type="button"
                aria-pressed={on}
                onClick={() => setKind(l.kind)}
                whileTap={{ scale: 0.97 }}
                className={cn("relative flex min-w-0 flex-col justify-between gap-10 overflow-hidden rounded-[2rem] p-7 text-left transition-[flex-grow] duration-700 ease-bounce lg:basis-0 lg:p-10", l.cor, on ? "grow-[1.7]" : "grow")}
              >
                <motion.span animate={{ scale: on ? 1 : 0.7, rotate: on ? 0 : -8 }} transition={{ type: "spring", stiffness: 260, damping: 12 }} className="block h-24 w-24 origin-left">
                  {l.kind === "motion" ? (
                    <Image src="/logo/logo-white.png" alt="" width={200} height={200} className="h-full w-full object-contain" />
                  ) : (
                    <NozyxMark className="h-20 w-20" />
                  )}
                </motion.span>
                <span className="block">
                  <span className="block text-4xl font-extrabold leading-none tracking-[-0.045em] sm:text-5xl">{l.nome}</span>
                  <span className="mt-4 block max-w-lg text-lg leading-snug">{l.texto}</span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <Rise className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
          <p className="max-w-sm text-lg leading-snug sm:text-xl">
            Complete a frase. Ela vai pronta para o meu WhatsApp e a gente combina o resto por lá.
          </p>
          <PedidoForm kind={kind} onKind={setKind} verde={verde} />
        </Rise>
      </section>

      {faq.length > 0 && (
        <section id="duvidas" className="bg-white px-5 py-20 text-ink sm:px-8 lg:py-32">
          <Words text="Antes de me chamar" className="title" />
          <dl className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:mt-14">
            {faq.map((item, i) => (
              <Rise key={item.question} delay={(i % 2) * 0.07}>
                <dt className="text-xl font-bold leading-snug tracking-tight sm:text-2xl">{item.question}</dt>
                <dd className="mt-3 max-w-xl text-lg leading-relaxed">{item.answer}</dd>
              </Rise>
            ))}
          </dl>
        </section>
      )}
    </>
  );
}
