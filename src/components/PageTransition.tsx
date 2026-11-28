import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { useIsMobile } from "@/components/Cinema";

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Cinematic curtain wipe between routes: on exit a red then a black panel
 * rise from the bottom to cover the screen; on enter they retract upward.
 */
function Panel({ className, inDelay, outDelay }: { className: string; inDelay: number; outDelay: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[70] ${className}`}
      initial={{ scaleY: 1, originY: 0 }}
      animate={{ scaleY: 0, originY: 0, transition: { duration: 0.65, delay: inDelay, ease } }}
      exit={{ scaleY: 1, originY: 1, transition: { scaleY: { duration: 0.5, delay: outDelay, ease }, originY: { duration: 0 } } }}
    />
  );
}

export default function PageTransition({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile();
  if (isMobile) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0.6, y: -30, transition: { duration: 0.6, ease } }}
      >
        {children}
      </motion.div>
      <Panel className="bg-story" inDelay={0.12} outDelay={0} />
      <Panel className="flex items-center justify-center bg-ink" inDelay={0} outDelay={0.1} />
    </>
  );
}
