"use client";

import { useState } from "react";
import { artQuantityOptions, durationOptions, kindOptions, narrationOptions } from "@/data/prices";
import { buildPedidoMessage, createWhatsAppLinkDefault } from "@/lib/whatsapp";

export type Kind = (typeof kindOptions)[number]["value"];

/** O pedido é uma frase: a pessoa completa e ela vai pronta para o WhatsApp. */
export default function PedidoForm({ kind, onKind, verde }: { kind: Kind; onKind: (k: Kind) => void; verde: boolean }) {
  const [duracao, setDuracao] = useState(durationOptions[1]);
  const [narracao, setNarracao] = useState(narrationOptions[0]);
  const [quantidade, setQuantidade] = useState(artQuantityOptions[1]);
  const [marca, setMarca] = useState("");
  const isVideo = kind === "motion" || kind === "nozyx";

  const message = buildPedidoMessage({
    tipo: kindOptions.find((k) => k.value === kind)!.label,
    detalhes: isVideo ? [duracao, narracao] : kind === "artes" ? [quantidade] : [],
    marca,
  });

  return (
    <div className={verde ? "pedido-verde flex flex-col items-start gap-10" : "flex flex-col items-start gap-10"}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-4 text-2xl font-bold tracking-tight sm:text-4xl">
        <span>Quero</span>
        <Pick label="O que você precisa" value={kind} onChange={(v) => onKind(v as Kind)} options={kindOptions} />
        {isVideo && (
          <>
            <span>de</span>
            <Pick label="Duração" value={duracao} onChange={setDuracao} options={durationOptions} />
            <Pick label="Narração" value={narracao} onChange={setNarracao} options={narrationOptions} />
          </>
        )}
        {kind === "artes" && (
          <Pick label="Quantidade" value={quantidade} onChange={setQuantidade} options={artQuantityOptions} />
        )}
        <span>para</span>
        <input
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          aria-label="Nome da sua marca"
          placeholder="nome da sua marca"
          maxLength={80}
          className="field w-full placeholder:text-white/70 sm:w-[22rem]"
        />
      </div>
      <a
        href={createWhatsAppLinkDefault(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn min-h-14 bg-white px-8 text-lg text-ink hover:bg-brand-soft"
      >
        Enviar no WhatsApp
      </a>
    </div>
  );
}

function Pick({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: readonly (string | { value: string; label: string })[];
}) {
  return (
    <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className="field pick max-w-full">
      {options.map((o) => {
        const opt = typeof o === "string" ? { value: o, label: o } : o;
        return (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        );
      })}
    </select>
  );
}
