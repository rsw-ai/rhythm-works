import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Viewfinder, useIsMobile } from "@/components/Cinema";

export default function PageHero({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  children?: ReactNode;
}) {
  const isMobile = useIsMobile();
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-story/20 blur-[160px] animate-pulse-slow max-lg:hidden" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.04),transparent_60%)]" />
      <span className="text-outline pointer-events-none absolute -right-4 bottom-0 hidden select-none whitespace-nowrap sm:block font-display text-[18vw] font-extrabold uppercase leading-none lg:text-[13rem]">
        {eyebrow}
      </span>
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute inset-x-8 bottom-4 top-28 hidden sm:block"
        >
          <Viewfinder className="inset-0" label={eyebrow} />
        </motion.div>
      )}
      <div className="container-x relative">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.span>
        <h1 className="h-display mt-6 max-w-4xl overflow-hidden pb-[0.08em] text-6xl sm:text-7xl lg:text-8xl">
          <motion.span
            className="block"
            initial={{ y: "105%", rotate: 1.5 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {title}
          </motion.span>
        </h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-2xl text-lg leading-relaxed text-ash"
          >
            {text}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
