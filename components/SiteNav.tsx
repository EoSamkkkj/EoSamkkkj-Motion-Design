"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { createWhatsAppLinkDefault, whatsappMessages } from "@/lib/whatsapp";
import NozyxMark from "./NozyxMark";

/** A barra acompanha a história: verde e com o rosto do Sam no começo, azul e com a Nozyx depois da virada. */
export default function SiteNav() {
  const [top, setTop] = useState(true);
  const [nozyx, setNozyx] = useState(false);

  useEffect(() => {
    const read = () => {
      setTop(window.scrollY < 40);
      const el = document.getElementById("nozyx");
      const end = document.getElementById("orcamento");
      const mid = window.innerHeight * 0.5;
      setNozyx(
        !!el && !!end && el.getBoundingClientRect().top + el.offsetHeight * 0.45 < mid && end.getBoundingClientRect().top > mid
      );
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        top ? "text-verde-deep" : "text-white",
        top ? "bg-transparent" : nozyx ? "bg-noite-azul" : "bg-noite"
      )}
    >
      <div className="mx-auto flex h-16 items-center justify-between gap-4 px-5 sm:px-8">
        <a href={nozyx ? "#nozyx" : "#inicio"} className="flex h-10 min-w-10 items-center rounded">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={nozyx ? "n" : "s"}
              initial={{ y: 34, rotate: 20, opacity: 0 }}
              animate={{ y: 0, rotate: 0, opacity: 1 }}
              exit={{ y: -34, rotate: -20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 17 }}
              className="flex items-center gap-3 text-lg font-bold tracking-tight"
            >
              {nozyx ? (
                <>
                  <NozyxMark className="h-7 w-7" /> Nozyx
                </>
              ) : (
                <>
                  <span
                    aria-hidden="true"
                    className="h-10 w-10 bg-current"
                    style={{ mask: "url(/logo/logo-white.png) center / contain no-repeat", WebkitMask: "url(/logo/logo-white.png) center / contain no-repeat" }}
                  />
                  {siteConfig.name}
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </a>
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex">
          {siteConfig.nav.map((n) => (
            <a key={n.href} href={n.href} className="navlink rounded text-base font-medium">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href={createWhatsAppLinkDefault(whatsappMessages.geral)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("btn text-white hover:bg-white hover:text-ink", nozyx ? "bg-brand" : "bg-verde-dark")}
        >
          <span className="sm:hidden">Chamar</span>
          <span className="hidden sm:inline">Chamar no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
