"use client";

import { Fragment } from "react";
import { motion } from "motion/react";

/** Título em que cada palavra sobe de dentro da linha com um quique. */
export default function Words({
  text,
  as = "h2",
  className,
  delay = 0,
  onLoad = false,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
  /** anima ao abrir a página, em vez de ao entrar na tela */
  onLoad?: boolean;
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      aria-label={text}
      initial="off"
      {...(onLoad ? { animate: "on" } : { whileInView: "on", viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
    >
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
        {i > 0 && " "}
        <span aria-hidden="true" className="-mx-[0.1em] -mb-[0.2em] -mt-[0.12em] inline-block overflow-hidden px-[0.1em] pb-[0.2em] pt-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ off: { y: "125%", rotate: 7 }, on: { y: 0, rotate: 0 } }}
            transition={{ type: "spring", stiffness: 170, damping: 15 }}
          >
            {w}
          </motion.span>
        </span>
        </Fragment>
      ))}
    </Tag>
  );
}
