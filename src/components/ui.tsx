import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

/* ---------- Reveal on scroll ---------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
}) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <span className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</span>}
      <h2 className={`h-display mt-5 overflow-hidden pb-[0.08em] text-5xl sm:text-6xl lg:text-7xl ${light ? "text-ink" : "text-studio"}`}>
        <motion.span
          className="block"
          initial={{ y: "105%", rotate: 1.5 }}
          whileInView={{ y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.span>
      </h2>
      {text && <p className={`mt-6 text-base leading-relaxed sm:text-lg ${light ? "text-ink/70" : "text-ash"}`}>{text}</p>}
    </Reveal>
  );
}

/* ---------- Buttons ---------- */
type BtnProps = {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({ to, href, children, variant = "primary", className = "", onClick, type = "button", disabled }: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";
  const styles = {
    primary: "bg-story text-white shadow-[0_0_40px_-10px_#b92332] hover:bg-story-light hover:shadow-[0_0_48px_-8px_#d63447]",
    ghost: "border border-white/15 text-studio hover:border-story hover:text-story",
    light: "bg-studio text-ink hover:bg-mist",
  }[variant];
  const inner = (
    <>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  if (to) return <Link to={to} className={`${base} ${styles} ${className}`}>{inner}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={`${base} ${styles} ${className}`}>{inner}</a>;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles} ${className}`}>
      {inner}
    </button>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { duration: 1800, bounce: 0 });

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
    });
    return unsub;
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

/* ---------- Tag chip ---------- */
export function Chip({ children, active = false, onClick }: { children: ReactNode; active?: boolean; onClick?: () => void }) {
  const Comp = onClick ? "button" : "span";
  return (
    <Comp
      onClick={onClick}
      type={onClick ? "button" : undefined}
      className={`rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
        active
          ? "border-story bg-story text-white"
          : "border-white/10 text-studio/70 hover:border-story/60 hover:text-studio"
      }`}
    >
      {children}
    </Comp>
  );
}
