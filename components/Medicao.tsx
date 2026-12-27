"use client";

import { useEffect } from "react";
import { Analytics } from "@vercel/analytics/next";
import { medir } from "@/lib/medicao";

/** Conta visitas e cliques no WhatsApp, sem cookies. Só no site, não no painel. */
export default function Medicao() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
      if (link) medir("whatsapp");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return <Analytics />;
}
