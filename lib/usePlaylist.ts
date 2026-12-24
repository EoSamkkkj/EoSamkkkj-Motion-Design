"use client";

import { useCallback, useState } from "react";

/** Vídeo sob o mouse e vídeo aberto no player, com as setas dando a volta. */
export function usePlaylist<T>(items: T[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const step = useCallback(
    (by: number) => setIndex((i) => (i === null ? i : (i + by + items.length) % items.length)),
    [items.length]
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);
  const close = useCallback(() => setIndex(null), []);

  return {
    selected: index === null ? null : items[index] ?? null,
    open: setIndex,
    modal: { index: index ?? 0, total: items.length, onPrev: prev, onNext: next, onClose: close },
    hover: (id: string) => ({
      isActive: activeId === id,
      onHoverStart: () => setActiveId(id),
      onHoverEnd: () => setActiveId((cur) => (cur === id ? null : cur)),
    }),
  };
}
