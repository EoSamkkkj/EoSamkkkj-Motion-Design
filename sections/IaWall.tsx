"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import NozyxMark from "@/components/NozyxMark";
import Rise from "@/components/Rise";
import VideoCard from "@/components/VideoCard";
import VideoCta from "@/components/VideoCta";
import VideoModal from "@/components/VideoModal";
import type { PortfolioVideo } from "@/lib/content-types";
import { usePlaylist } from "@/lib/usePlaylist";
import { createWhatsAppLinkDefault } from "@/lib/whatsapp";

const LABEL = "Vídeo com IA";

/** Parede de vídeos: no computador as colunas pares sobem mais devagar que as ímpares. */
export default function IaWall({ videos }: { videos: PortfolioVideo[] }) {
  const wall = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const list = usePlaylist(videos);
  const { scrollYProgress } = useScroll({ target: wall, offset: ["start end", "end start"] });
  const shift = useTransform(scrollYProgress, [0, 1], reduce ? ["0px", "0px"] : ["110px", "-110px"]);

  if (!videos.length) return null;

  return (
    <section id="ia" className="overflow-hidden bg-brand px-5 pb-24 pt-20 text-white sm:px-8 lg:pb-44 lg:pt-32">
      <Rise className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <h2 className="title">Vídeos com IA</h2>
        <p className="max-w-md text-lg leading-snug">
          Feitos pela Nozyx, minha agência, para anunciar no Reels, no TikTok e nos Stories.
        </p>
      </Rise>
      <motion.ul
        ref={wall}
        style={{ ["--shift" as string]: shift }}
        className="wall mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:mt-28 lg:grid-cols-4"
      >
        {videos.map((v, i) => (
          <li key={v.id}>
            <Rise delay={(i % 4) * 0.07}>
              <VideoCard
                video={v}
                levelLabel={LABEL}
                {...list.hover(v.id)}
                onOpen={() => list.open(i)}
                className="w-full"
              />
            </Rise>
          </li>
        ))}
        <li>
          <a
            href={createWhatsAppLinkDefault("Olá, Sam! Vi os vídeos com IA da Nozyx e quero um para a minha marca.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex aspect-[9/16] flex-col justify-between rounded-2xl bg-ink p-5 transition-transform duration-500 ease-bounce hover:-translate-y-2 sm:p-7"
          >
            <NozyxMark className="h-12 w-12 transition-transform duration-500 ease-bounce group-hover:scale-110 sm:h-20 sm:w-20" />
            <span className="text-2xl font-extrabold leading-none tracking-tight lg:text-3xl">Quero um para mim</span>
          </a>
        </li>
      </motion.ul>
      <VideoModal
        video={list.selected}
        levelLabel={LABEL}
        {...list.modal}
        footer={list.selected && <VideoCta tipo={LABEL} tema={list.selected.category} />}
      />
    </section>
  );
}
