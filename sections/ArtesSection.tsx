"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Rise from "@/components/Rise";
import Words from "@/components/Words";
import { artes } from "@/data/artes";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** Mesa de artes: uma aberta grande, as outras em volta para trocar. */
export default function ArtesSection() {
  const [index, setIndex] = useState(0);
  const arte = artes[index];

  return (
    <section id="artes" className="bg-brand-light px-5 py-24 text-ink sm:px-8 lg:py-28">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="lg:order-2 lg:flex lg:flex-col lg:justify-between lg:gap-10">
          <Rise className="flex flex-col gap-4">
            <Words text="Artes para redes sociais" className="title" />
            <p className="max-w-md text-lg leading-snug">Posts e carrosséis com a cara da sua marca. Escolha um para ver de perto.</p>
          </Rise>
          <ul className="mt-8 hidden grid-cols-5 gap-4 lg:grid">
            {artes.map((a, i) => (
              <li key={a.file}>
                <Thumb file={a.file} tema={a.tema} on={i === index} onClick={() => setIndex(i)} />
              </li>
            ))}
          </ul>
        </div>

        <Rise className="lg:order-1">
          <div className="relative mx-auto aspect-[4/5] overflow-hidden rounded-2xl bg-white lg:max-h-[70svh]">
            <AnimatePresence initial={false}>
              <motion.img
                key={arte.file}
                src={`/artes/${arte.file}.webp`}
                alt={`Arte para ${arte.tema.toLowerCase()}`}
                initial={{ y: "100%" }}
                animate={{ y: 0, zIndex: 1 }}
                exit={{ scale: 0.94, zIndex: 0 }}
                transition={{ type: "spring", stiffness: 190, damping: 24 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg font-semibold">{arte.tema}</p>
            <a
              href={createWhatsAppLinkDefault(whatsappMessages.arte(arte.tema))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-ink text-white hover:bg-brand"
            >
              Quero uma arte assim
            </a>
          </div>
        </Rise>

        <ul className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden">
          {artes.map((a, i) => (
            <li key={a.file} className="w-24 shrink-0 py-1">
              <Thumb file={a.file} tema={a.tema} on={i === index} onClick={() => setIndex(i)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Thumb({ file, tema, on, onClick }: { file: string; tema: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={`Ver arte: ${tema}`}
      className={cn(
        "block w-full overflow-hidden rounded-lg transition-transform duration-500 ease-bounce hover:-translate-y-1.5 active:scale-95",
        on && "outline outline-4 outline-brand"
      )}
    >
      <img src={`/artes/${file}-p.webp`} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
    </button>
  );
}
