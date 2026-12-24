"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { parseVideo, videoPreviewEmbed, videoThumbnail } from "@/lib/video";
import type { PortfolioVideo } from "@/lib/content-types";
import { cn } from "@/lib/utils";
import HlsVideo from "./HlsVideo";

interface VideoCardProps {
  video: PortfolioVideo;
  levelLabel: string;
  isActive: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onOpen: () => void;
  className?: string;
}

/** Formato padrão quando o Vimeo/YouTube não informa: vertical, como os Reels. */
export const DEFAULT_RATIO = 9 / 16;

export default function VideoCard({
  video,
  levelLabel,
  isActive,
  onHoverStart,
  onHoverEnd,
  onOpen,
  className,
}: VideoCardProps) {
  // a capa só sai de cena quando o preview já está tocando — sem flash preto
  const [previewReady, setPreviewReady] = useState(false);
  const src = parseVideo(video.videoUrl);
  const thumb = video.meta?.thumbnail ?? videoThumbnail(src);
  const preview = videoPreviewEmbed(src);
  const ratio = video.meta?.ratio ?? DEFAULT_RATIO;
  const duration = video.duration ?? video.meta?.duration;

  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!isActive) {
      setPreviewReady(false);
      return;
    }
    // o player do Vimeo avisa quando o vídeo realmente começou a andar
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frameRef.current?.contentWindow) return;
      try {
        const data = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (data?.event === "playProgress" || data?.event === "play") setPreviewReady(true);
      } catch {}
    };
    window.addEventListener("message", onMessage);
    // garantia para players que não avisam (YouTube)
    if (src.kind === "hls") return () => window.removeEventListener("message", onMessage);
    const fallback = window.setTimeout(() => setPreviewReady(true), src.kind === "vimeo" ? 4000 : 1500);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(fallback);
    };
  }, [isActive, src.kind]);

  function listenToPlayer() {
    const win = frameRef.current?.contentWindow;
    if (!win || src.kind !== "vimeo") return;
    for (const value of ["play", "playProgress"]) {
      win.postMessage(JSON.stringify({ method: "addEventListener", value }), "https://player.vimeo.com");
    }
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      className={cn("group block text-left", className)}
      aria-label={`Assistir ${video.meta?.title ?? video.category}, ${levelLabel}`}
    >
      <span
        style={{ aspectRatio: ratio }}
        className="relative block w-full overflow-hidden rounded-2xl bg-black transition-transform duration-500 ease-bounce group-hover:-translate-y-2 group-active:scale-[0.97]"
      >
        {/* preview silencioso, só monta com o mouse em cima */}
        {isActive &&
          (preview ? (
            <iframe
              src={preview}
              title=""
              tabIndex={-1}
              allow="autoplay"
              ref={frameRef}
              onLoad={listenToPlayer}
              className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03]"
            />
          ) : src.kind === "hls" ? (
            <HlsVideo
              url={src.url}
              autoPlay
              muted
              loop
              onPlaying={() => setPreviewReady(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          ) : src.kind === "file" ? (
            <video
              src={src.url}
              autoPlay
              muted
              loop
              playsInline
              onPlaying={() => setPreviewReady(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          ) : null)}

        {thumb ? (
          <img
            src={thumb}
            alt=""
            loading="lazy"
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-500",
              isActive && previewReady && "opacity-0"
            )}
          />
        ) : src.kind === "file" && !isActive ? (
          <video
            src={`${src.url}#t=0.5`}
            muted
            playsInline
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : null}

        <span
          className={cn(
            "absolute bottom-3 left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink transition duration-500 ease-bounce group-hover:scale-125",
            isActive && previewReady && "opacity-0"
          )}
        >
          <Play size={16} className="ml-0.5 fill-current" />
        </span>
      </span>
      <span className="mt-3 flex items-baseline justify-between gap-3 text-base font-semibold">
        <span>{video.meta?.title ?? video.category}</span>
        {duration && <span className="font-medium tabular-nums">{duration}</span>}
      </span>
    </button>
  );
}
