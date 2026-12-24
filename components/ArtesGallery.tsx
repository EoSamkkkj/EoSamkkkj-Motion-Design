"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Arte } from "@/data/artes";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";

const btn =
  "flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-colors hover:border-brand hover:bg-brand";

export default function ArtesGallery({ items }: { items: Arte[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const arte = index === null ? null : items[index];
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
    document.body.style.overflow = index === null ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [index]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {items.map((a, i) => (
          <button
            key={a.file}
            type="button"
            onClick={() => setIndex(i)}
            data-cursor="Ver"
            aria-label={`Ver arte: ${a.tema}`}
            className="group overflow-hidden rounded-2xl bg-cloud shadow-soft ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-glow"
          >
            <img
              src={`/artes/${a.file}-p.webp`}
              alt=""
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Arte ampliada"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-auto max-h-none max-w-none cursor-auto bg-transparent p-1 text-white backdrop:bg-ink/95"
      >
        {arte && (
          <div className="flex w-[min(92vw,34rem)] flex-col gap-4">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span>{arte.tema}</span>
              <button type="button" aria-label="Fechar" onClick={() => setIndex(null)} className={btn}>
                <X size={18} />
              </button>
            </div>
            <div className="relative">
              <img
                key={arte.file}
                src={`/artes/${arte.file}.webp`}
                alt={arte.tema}
                className="mx-auto max-h-[68dvh] rounded-2xl"
              />
              <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between [&>button]:pointer-events-auto">
                <button type="button" aria-label="Arte anterior" onClick={() => step(-1)} className={btn}>
                  <ChevronLeft size={22} />
                </button>
                <button type="button" aria-label="Próxima arte" onClick={() => step(1)} className={btn}>
                  <ChevronRight size={22} />
                </button>
              </div>
            </div>
            <a
              href={createWhatsAppLinkDefault(whatsappMessages.arte(arte.tema))}
              target="_blank"
              rel="noopener noreferrer"
              className="self-center rounded-full bg-brand px-6 py-3 text-sm font-medium transition-colors hover:bg-brand-dark"
            >
              Quero uma arte assim
            </a>
          </div>
        )}
      </dialog>
    </>
  );
}
