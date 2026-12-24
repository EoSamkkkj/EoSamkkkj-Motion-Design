"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import VideoCard from "@/components/VideoCard";
import VideoCta from "@/components/VideoCta";
import VideoModal from "@/components/VideoModal";
import Rise from "@/components/Rise";
import type { PortfolioLevel, PortfolioVideo } from "@/lib/content-types";
import { usePlaylist } from "@/lib/usePlaylist";
import { cn } from "@/lib/utils";

/**
 * Rolo de filme: no computador a página segura a tela e os vídeos passam de
 * lado conforme a rolagem. No celular (e com movimento reduzido) é uma faixa
 * comum de arrastar com o dedo.
 */
export default function MotionReel({ videos, levels }: { videos: PortfolioVideo[]; levels: PortfolioLevel[] }) {
  const section = useRef<HTMLElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [travel, setTravel] = useState(0);
  const list = usePlaylist(videos);
  const labelOf = (id: string) => levels.find((l) => l.id === id)?.label ?? id;

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const measure = () =>
      setTravel(wide.matches && !reduce ? Math.max(0, el.scrollWidth - document.documentElement.clientWidth) : 0);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reduce, videos.length]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const pinned = travel > 0;

  // Tab em um vídeo fora da tela: rola a página até ele aparecer
  const reveal = (e: React.FocusEvent<HTMLLIElement>) => {
    const el = section.current;
    if (!pinned || !el || !e.target.matches(":focus-visible")) return;
    const left = e.currentTarget.offsetLeft - 80;
    window.scrollTo({ top: el.offsetTop + Math.min(travel, Math.max(0, left)) });
  };

  if (!videos.length) return null;

  return (
    <section
      id="motion"
      ref={section}
      className="bg-ink text-white"
      style={pinned ? { height: `calc(100dvh + ${travel}px)` } : undefined}
    >
      <div className={cn("flex flex-col justify-center gap-10 py-20", pinned && "sticky top-0 h-dvh gap-[4vh] overflow-hidden pb-6 pt-20")}>
        <Rise className="flex flex-col justify-between gap-4 px-5 sm:px-8 lg:flex-row lg:items-end">
          <h2 className="title">Motion profissional</h2>
          <p className="max-w-md text-lg leading-snug">
            Cada cena desenhada e animada para uma marca só, com narração e som no ponto.
          </p>
        </Rise>
        <motion.ul
          ref={strip}
          style={{ x }}
          className={cn(
            "flex gap-4 px-5 sm:gap-6 sm:px-8",
            pinned ? "w-max" : "snap-x snap-mandatory scroll-px-5 overflow-x-auto pt-2 sm:scroll-px-8"
          )}
        >
          {videos.map((v, i) => (
            <li key={v.id} className="shrink-0 snap-start" onFocus={reveal}>
              <VideoCard
                video={v}
                levelLabel={labelOf(v.level)}
                {...list.hover(v.id)}
                onOpen={() => list.open(i)}
                className="w-[62vw] max-w-[17rem] lg:w-[calc(58vh*9/16)] lg:max-w-none"
              />
            </li>
          ))}
        </motion.ul>
      </div>
      <VideoModal
        video={list.selected}
        levelLabel={list.selected ? labelOf(list.selected.level) : ""}
        {...list.modal}
        footer={list.selected && <VideoCta tipo={labelOf(list.selected.level)} tema={list.selected.meta?.title ?? list.selected.category} />}
      />
    </section>
  );
}
