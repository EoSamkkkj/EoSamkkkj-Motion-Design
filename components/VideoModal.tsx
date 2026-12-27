"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { parseVideo, videoPlayerEmbed } from "@/lib/video";
import { medir } from "@/lib/medicao";
import type { PortfolioVideo } from "@/lib/content-types";
import HlsVideo from "./HlsVideo";

/** Formato padrão quando o Vimeo/YouTube não informa: vertical, como os Reels. */
const DEFAULT_RATIO = 9 / 16;

interface VideoModalProps {
  video: PortfolioVideo | null;
  levelLabel: string;
  /** posição na lista atual, para "3 / 9" e as setas */
  index?: number;
  total?: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
  /** texto embaixo do vídeo (ex.: "Esse é o tipo de resultado…") */
  footer?: ReactNode;
}

export default function VideoModal({
  video,
  levelLabel,
  index = 0,
  total = 1,
  onPrev,
  onNext,
  onClose,
  footer,
}: VideoModalProps) {
  const videoId = video?.id;
  useEffect(() => {
    if (videoId) medir(`video/${videoId}`);
  }, [videoId]);

  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev?.();
      if (e.key === "ArrowRight") onNext?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose, onPrev, onNext]);

  const src = video ? parseVideo(video.videoUrl) : null;
  const embed = src ? videoPlayerEmbed(src) : null;
  const ratio = video?.meta?.ratio ?? DEFAULT_RATIO;
  const many = total > 1;

  return (
    <AnimatePresence>
      {video && src && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Vídeo: ${video.category}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-hidden bg-ink p-4 sm:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col"
            style={{
              // ocupa o máximo da tela mantendo o formato do vídeo: sem bordas pretas
              width: `min(calc((100dvh - ${footer ? 13 : 9}rem) * ${ratio}), calc(100vw - 2rem), 64rem)`,
            }}
          >
            <div className="mb-3 flex items-center justify-between gap-3 text-white">
              <span className="min-w-0 truncate text-base font-semibold">
                {video.meta?.title ?? video.category}
                {many && (
                  <span className="ml-3 font-medium tabular-nums">
                    {index + 1} de {total}
                  </span>
                )}
              </span>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Fechar vídeo"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.85 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
              >
                <X size={18} />
              </motion.button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                style={{ aspectRatio: ratio }}
                className="w-full overflow-hidden rounded-2xl bg-black"
              >
                {embed ? (
                  <iframe
                    src={embed}
                    title={`Projeto ${video.category}`}
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : src.kind === "hls" ? (
                  <HlsVideo url={src.url} controls autoPlay className="h-full w-full bg-black object-cover" />
                ) : src.kind === "file" ? (
                  <video src={src.url} controls autoPlay playsInline className="h-full w-full bg-black object-cover" />
                ) : null}
              </motion.div>
            </AnimatePresence>

            {footer && (
              <div className="mt-4 text-balance text-center text-sm leading-relaxed text-white">{footer}</div>
            )}

            {many && (
              <>
                {/* setas ao lado do vídeo no PC, embaixo no celular */}
                <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between sm:hidden">
                  <NavButton dir="prev" onClick={onPrev} />
                  <NavButton dir="next" onClick={onNext} />
                </div>
                <div className="pointer-events-none absolute inset-y-0 -left-20 -right-20 hidden items-center justify-between pt-12 sm:flex">
                  <NavButton dir="prev" onClick={onPrev} />
                  <NavButton dir="next" onClick={onNext} />
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ dir, onClick }: { dir: "prev" | "next"; onClick?: () => void }) {
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Vídeo anterior" : "Próximo vídeo"}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.88 }}
      className="pointer-events-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-brand hover:text-white"
    >
      <Icon size={22} />
    </motion.button>
  );
}
