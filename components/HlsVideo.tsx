"use client";

import { useEffect, useRef, type VideoHTMLAttributes } from "react";

interface HlsVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  url: string;
}

/**
 * Toca os vídeos em streaming hospedados no próprio site. Usa o hls.js, que só
 * é baixado quando um vídeo abre; iPhone e navegadores sem suporte a ele usam o
 * player nativo.
 */
export default function HlsVideo({ url, ...props }: HlsVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop = false;
    let hls: { destroy(): void } | undefined;
    (async () => {
      try {
        const { default: Hls } = await import("hls.js");
        if (stop) return;
        if (Hls.isSupported()) {
          const h = new Hls();
          hls = h;
          h.loadSource(url);
          h.attachMedia(el);
          h.on(Hls.Events.MANIFEST_PARSED, () => {
            if (el.autoplay) el.play().catch(() => {});
          });
          return;
        }
      } catch {}
      if (!stop) el.src = url;
    })();
    return () => {
      stop = true;
      hls?.destroy();
    };
  }, [url]);

  return (
    <video
      ref={ref}
      playsInline
      controlsList="nodownload"
      disablePictureInPicture
      onContextMenu={(e) => e.preventDefault()}
      {...props}
    />
  );
}
