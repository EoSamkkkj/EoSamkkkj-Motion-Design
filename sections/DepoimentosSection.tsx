"use client";

import Image from "next/image";
import { motion } from "motion/react";
import Rise from "@/components/Rise";
import Words from "@/components/Words";
import { depoimentos } from "@/data/depoimentos";

/** Prints do WhatsApp chegando como mensagem: crescem do canto da conversa. */
export default function DepoimentosSection() {
  return (
    <section id="depoimentos" className="overflow-hidden bg-white px-5 py-20 text-ink sm:px-8 lg:py-32">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <Words text="O que chega depois da entrega" className="title" />
        <Rise delay={0.1} className="max-w-xl text-lg leading-relaxed sm:text-xl lg:self-end">
          <p>Conversas reais com clientes no meu WhatsApp. Só tirei os nomes, para preservar cada um.</p>
        </Rise>
      </div>
      <ul className="mt-10 gap-5 sm:columns-2 lg:mt-14 lg:columns-3">
        {depoimentos.map((d, i) => (
          <motion.li
            key={d.file}
            className="mb-5 origin-bottom-left break-inside-avoid overflow-hidden rounded-[2rem] bg-[#161717] p-3 lg:p-4"
            initial={{ opacity: 0, scale: 0.7, rotate: -4 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            whileHover={{ y: -8, rotate: i % 2 ? 1 : -1 }}
            viewport={{ once: true, margin: "0px 0px -8% 0px" }}
            transition={{ type: "spring", stiffness: 210, damping: 16 }}
          >
            <Image src={`/depoimentos/${d.file}.webp`} alt={`Mensagem de cliente: ${d.texto}`} width={548} height={d.altura} unoptimized className="h-auto w-full" />
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
