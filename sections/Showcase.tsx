"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Volume2 } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import Motivo from "@/components/Motivo";
import VideoCta from "@/components/VideoCta";
import VideoModal from "@/components/VideoModal";
import Words from "@/components/Words";
import type { Projeto } from "@/data/projetos";
import type { PortfolioVideo } from "@/lib/content-types";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const bounce = { type: "spring", stiffness: 230, damping: 17 } as const;

interface ShowcaseProps {
  id: string;
  titulo: string;
  texto: string;
  projetos: Projeto[];
  /** "nozyx" inverte o palco: tela à esquerda, história à direita */
  lado?: "sam" | "nozyx";
}

/**
 * Uma aba por cliente. Trocar de aba (toque, setas ou arrastar) pinta a seção
 * inteira com a paleta daquele vídeo e conta como ele foi criado.
 */
export default function Showcase({ id, titulo, texto, projetos, lado = "sam" }: ShowcaseProps) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [front, setFront] = useState(0);
  const [aberto, setAberto] = useState<number | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const arrastou = useRef(false);
  const p = projetos[index];

  const go = (to: number) => {
    const next = (to + projetos.length) % projetos.length;
    if (next === index) return;
    setState([next, to > index ? 1 : -1]);
    setFront(0);
  };

  // mantém a aba ativa à vista, sem mexer na rolagem da página
  useEffect(() => {
    const row = tabs.current;
    const on = row?.children[index] as HTMLElement | undefined;
    if (row && on) row.scrollTo({ left: on.offsetLeft - row.clientWidth / 2 + on.clientWidth / 2, behavior: "smooth" });
  }, [index]);

  if (!p) return null;

  const videos: PortfolioVideo[] = p.videos.map((v) => ({
    id: v.url,
    level: "",
    category: v.nome,
    videoUrl: v.url,
    meta: { title: `${p.cliente}: ${v.nome}`, ratio: v.largo ? 16 / 9 : 9 / 16 },
  }));

  return (
    <motion.section
      id={id}
      initial={false}
      animate={{ backgroundColor: p.cor.fundo, color: p.cor.texto }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden pb-14 pt-24 lg:flex lg:min-h-[100svh] lg:flex-col lg:pb-8 lg:pt-20"
      onKeyDown={(e) => {
        if (!(e.target as HTMLElement).closest('[role="tablist"]')) return;
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
      }}
    >
      <div className="flex flex-col justify-between gap-4 px-5 sm:px-8 lg:flex-row lg:items-end">
        <Words text={titulo} className="title lg:!text-7xl" />
        <p className="max-w-md text-lg leading-snug">{texto}</p>
      </div>

      <div className="relative z-10 mt-8 flex items-center justify-between gap-6 lg:mt-4 lg:pr-8">
      <div
        ref={tabs}
        role="tablist"
        aria-label={titulo}
        className="no-bar relative flex min-w-0 gap-1 overflow-x-auto px-5 py-1 sm:px-8"
      >
        {projetos.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`${id}-tab-${x.id}`}
            aria-selected={i === index}
            aria-controls={`${id}-painel`}
            tabIndex={i === index ? 0 : -1}
            onClick={() => go(i)}
            className="relative shrink-0 rounded-full px-5 py-3 text-base font-semibold transition-transform duration-300 ease-bounce hover:-translate-y-0.5 active:scale-95"
          >
            {i === index && (
              <motion.span
                layoutId={`${id}-aba`}
                className="absolute inset-0 rounded-full"
                initial={false}
                animate={{ backgroundColor: p.cor.destaque }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
              />
            )}
            <span className="relative" style={i === index ? { color: p.cor.sobreDestaque } : undefined}>
              {x.cliente}
            </span>
          </button>
        ))}
      </div>
        <Setas p={p} go={(by) => go(index + by)} className="hidden lg:flex" />
      </div>

      <div
        id={`${id}-painel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${p.id}`}
        className="relative lg:flex lg:flex-1 lg:flex-col lg:justify-center"
      >
        <motion.div
          drag="x"
          onDragStart={() => (arrastou.current = true)}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.3}
          dragTransition={{ bounceStiffness: 260, bounceDamping: 14 }}
          onDragEnd={(_, info) => {
            // o clique que vem junto com o fim do arrasto não abre o vídeo
            window.setTimeout(() => (arrastou.current = false), 60);
            if (info.offset.x < -70 || info.velocity.x < -500) go(index + 1);
            else if (info.offset.x > 70 || info.velocity.x > 500) go(index - 1);
          }}
          className="mt-6 cursor-grab lg:mt-0 touch-pan-y active:cursor-grabbing"
        >
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.div
              key={p.id}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: `${d * 60}%`, opacity: 0 }),
                on: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: `${d * -40}%`, opacity: 0 }),
              }}
              initial="enter"
              animate="on"
              exit="exit"
              transition={{ ...bounce, opacity: { duration: 0.25 } }}
              className="grid items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8"
            >
              <Historia p={p} className={cn("lg:col-span-5", lado === "nozyx" && "lg:order-2")} />
              <Palco
                p={p}
                front={front}
                onFront={(i) => !arrastou.current && setFront(i)}
                onPlay={() => !arrastou.current && setAberto(Math.min(front, p.videos.length - 1))}
                className="order-first lg:order-none lg:col-span-7"
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      <Setas p={p} go={(by) => go(index + by)} className="mt-8 flex justify-end px-5 sm:px-8 lg:hidden" />

      <VideoModal
        video={aberto === null ? null : videos[aberto] ?? null}
        levelLabel={p.cliente}
        index={aberto ?? 0}
        total={videos.length}
        onPrev={() => setAberto((i) => (i === null ? i : (i - 1 + videos.length) % videos.length))}
        onNext={() => setAberto((i) => (i === null ? i : (i + 1) % videos.length))}
        onClose={() => setAberto(null)}
        footer={<VideoCta tipo={p.ramo} tema={p.cliente} />}
      />
    </motion.section>
  );
}

function Setas({ p, go, className }: { p: Projeto; go: (by: number) => void; className: string }) {
  return (
    <div className={cn("shrink-0 gap-3", className)}>
      {[
        { by: -1, label: "Cliente anterior", Icon: ArrowLeft },
        { by: 1, label: "Próximo cliente", Icon: ArrowRight },
      ].map(({ by, label, Icon }) => (
        <motion.button
          key={by}
          type="button"
          aria-label={label}
          onClick={() => go(by)}
          whileHover={{ scale: 1.1, x: by * 4 }}
          whileTap={{ scale: 0.85 }}
          initial={false}
          animate={{ backgroundColor: p.cor.destaque, color: p.cor.sobreDestaque }}
          transition={bounce}
          className="flex h-14 w-14 items-center justify-center rounded-full"
        >
          <Icon size={24} strokeWidth={2.5} />
        </motion.button>
      ))}
    </div>
  );
}

/** As cores tiradas do vídeo, crescendo como barras. */
function Paleta({ p }: { p: Projeto }) {
  return (
    <ul className="flex h-14 items-end gap-1.5" aria-label={`Paleta de ${p.cliente}`}>
      {p.paleta.map((c, i) => (
        <motion.li
          key={c}
          initial={{ height: 0 }}
          animate={{ height: 56 }}
          transition={{ type: "spring", stiffness: 260, damping: 11, delay: 0.35 + i * 0.07 }}
          className="w-9 rounded-lg outline outline-2 outline-current sm:w-11"
          style={{ backgroundColor: c }}
        />
      ))}
    </ul>
  );
}

function Historia({ p, className }: { p: Projeto; className?: string }) {
  const sobe = (i: number) => ({
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { ...bounce, delay: 0.08 + i * 0.07 },
  });
  return (
    <div className={className}>
      <motion.h3 {...sobe(0)} className={cn(
          "text-balance text-5xl font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-6xl",
          p.cliente.length < 13 && "xl:text-7xl"
        )}>
        {p.cliente}
      </motion.h3>
      <motion.p {...sobe(1)} className="mt-2 text-lg font-semibold">
        {p.ramo}
      </motion.p>
      <motion.p {...sobe(2)} className="mt-4 max-w-lg text-lg leading-snug">
        {p.texto}
      </motion.p>
      <dl className="mt-6 flex max-w-lg flex-col gap-3">
        {p.detalhes.map(([t, d], i) => (
          <motion.div key={t} {...sobe(3 + i)} className="flex gap-4">
            <motion.span
              aria-hidden="true"
              className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-[4px]"
              style={{ backgroundColor: p.cor.destaque }}
              animate={{ rotate: [45, 225] }}
              transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity, repeatDelay: 1.4, ease: [0.34, 1.56, 0.64, 1] }}
            />
            <div>
              <dt className="text-lg font-bold leading-snug">{t}</dt>
              <dd className="mt-0.5 text-base leading-snug">{d}</dd>
            </div>
          </motion.div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5 lg:mt-6">
      <motion.a
        {...sobe(6)}
        href={createWhatsAppLinkDefault(whatsappMessages.video(p.ramo, p.cliente))}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        className="btn min-h-14 px-7 text-lg"
        style={{ backgroundColor: p.cor.destaque, color: p.cor.sobreDestaque }}
      >
        Quero um assim
      </motion.a>
        <Paleta p={p} />
      </div>
    </div>
  );
}

// posição de cada tela em relação à da frente
const lugar = [
  { x: "0%", rotate: 0, scale: 1, zIndex: 3 },
  { x: "74%", rotate: 9, scale: 0.78, zIndex: 2 },
  { x: "-74%", rotate: -9, scale: 0.78, zIndex: 1 },
];

function Palco({
  p,
  front,
  onFront,
  onPlay,
  className,
}: {
  p: Projeto;
  front: number;
  onFront: (i: number) => void;
  onPlay: () => void;
  className?: string;
}) {
  const varios = p.videos.length > 1;
  const telas = varios
    ? p.videos.map((v) => ({ nome: v.nome, capa: v.capa, loop: v.loop, largo: v.largo }))
    : [
        { nome: p.videos[0].nome, capa: p.videos[0].capa, loop: p.videos[0].loop, largo: p.videos[0].largo },
        ...(p.cenas ?? []).map((c) => ({ nome: "", capa: c, loop: undefined, largo: false })),
      ];

  return (
    <div className={cn("relative mx-auto flex h-[27rem] w-full items-center justify-center sm:h-[34rem] lg:h-[clamp(28rem,calc(100svh-17rem),46rem)]", className)}>
      <Motivo tipo={p.motivo} cor={p.cor.destaque} />
      {telas.map((t, i) => {
        const naFrente = i === front;
        const base = lugar[(i - front + telas.length) % telas.length] ?? lugar[2];
        // atrás de um vídeo deitado, as telas em pé abrem mais para continuar à vista
        const pos = !naFrente && telas[front]?.largo ? { ...base, x: base.x.startsWith("-") ? "-80%" : "80%" } : base;
        const deitado = naFrente && t.largo;
        return (
          <motion.div
            key={t.capa ?? i}
            className={cn("absolute", deitado ? "aspect-video w-full sm:w-[76%]" : "aspect-[9/16] h-[92%] sm:h-[94%]")}
            initial={{ y: 160, x: 0, rotate: 0, scale: 0.7 }}
            animate={{ y: 0, ...pos }}
            transition={{ type: "spring", stiffness: 170, damping: 14, delay: 0.06 * i }}
            style={{ zIndex: pos.zIndex }}
          >
            <motion.button
              type="button"
              onClick={() => (naFrente ? onPlay() : varios && onFront(i))}
              tabIndex={naFrente || varios ? 0 : -1}
              aria-hidden={!naFrente && !varios}
              aria-label={naFrente ? `Assistir ${p.cliente}, ${t.nome}, com som` : `Trazer ${t.nome} para a frente`}
              whileHover={naFrente || varios ? { y: -10, scale: 1.02 } : undefined}
              whileTap={naFrente || varios ? { scale: 0.96 } : undefined}
              transition={bounce}
              className={cn(
                "group relative block h-full w-full overflow-hidden rounded-[1.6rem] bg-black shadow-tela",
                !naFrente && !varios && "cursor-grab"
              )}
            >
              {naFrente && t.loop ? (
                <LoopVideo src={`/loops/${t.loop}.mp4`} poster={t.capa} className="h-full w-full object-cover" />
              ) : (
                <img src={t.capa} alt="" draggable={false} loading="lazy" className="h-full w-full object-cover" />
              )}
              {naFrente && (
                <span className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border-2 border-white bg-ink px-5 py-2.5 text-base font-semibold text-white transition-transform duration-300 ease-bounce group-hover:scale-110">
                  <Volume2 size={18} /> Ver com som
                </span>
              )}
              {!naFrente && varios && (
                <span className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-3 text-center text-lg font-semibold text-white">
                  {t.nome}
                </span>
              )}
            </motion.button>
          </motion.div>
        );
      })}
    </div>
  );
}
