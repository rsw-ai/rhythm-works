import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* ------------------------------------------------------------------ */
/* Environment helpers                                                 */
/* ------------------------------------------------------------------ */

const isBrowser = typeof window !== "undefined";

export const prefersReducedMotion = () =>
  isBrowser && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Phones, tablets and any touch device: render the lighter version of every effect. */
const MOBILE_QUERY = "(max-width: 1023px), (pointer: coarse)";

export function useIsMobile() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(MOBILE_QUERY);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

const isCoarsePointer = () => isBrowser && window.matchMedia("(pointer: coarse)").matches;

const INTRO_KEY = "rs-intro-played";

function shouldPlayIntro() {
  if (!isBrowser || prefersReducedMotion()) return false;
  try {
    return sessionStorage.getItem(INTRO_KEY) !== "1";
  } catch {
    return true;
  }
}

/* ------------------------------------------------------------------ */
/* Intro state: a tiny external store so the hero can wait for it      */
/* ------------------------------------------------------------------ */

let introDone = !shouldPlayIntro();
const listeners = new Set<() => void>();

function finishIntro() {
  if (introDone) return;
  introDone = true;
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* storage unavailable: intro simply replays next visit */
  }
  document.documentElement.style.overflow = "";
  lenis?.start();
  listeners.forEach((l) => l());
}

/** True once the opening title sequence has finished (or never played). */
export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => introDone,
    () => true,
  );
}

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis)                                               */
/* ------------------------------------------------------------------ */

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion() || isCoarsePointer()) return;
    const l = new Lenis({ lerp: 0.12, smoothWheel: true, wheelMultiplier: 0.95, anchors: { offset: -80 } });
    lenis = l;
    if (!introDone) l.stop();
    let id = 0;
    const raf = (t: number) => {
      l.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      l.destroy();
      lenis = null;
    };
  }, []);
}

/* ------------------------------------------------------------------ */
/* Opening title sequence                                              */
/* ------------------------------------------------------------------ */

const ease = [0.76, 0, 0.24, 1] as const;

export function IntroSequence() {
  const [show, setShow] = useState(!introDone);
  const [phase, setPhase] = useState<"leader" | "title">("leader");
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (!show) return;
    document.documentElement.style.overflow = "hidden";
    const timers = [
      setTimeout(() => setCount(2), 450),
      setTimeout(() => setCount(1), 900),
      setTimeout(() => setPhase("title"), 1350),
      setTimeout(() => setShow(false), 3100),
    ];
    return () => timers.forEach(clearTimeout);
  }, [show]);

  return (
    <AnimatePresence onExitComplete={finishIntro}>
      {show && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[100] cursor-pointer"
          onClick={() => setShow(false)}
          exit={{ pointerEvents: "none" }}
          aria-label="Opening titles. Click to skip."
          role="presentation"
        >
          {/* letterbox halves that split open on exit */}
          <motion.div className="absolute inset-x-0 top-0 h-1/2 bg-ink" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease }} />
          <motion.div className="absolute inset-x-0 bottom-0 h-1/2 bg-ink" exit={{ y: "100%" }} transition={{ duration: 0.9, ease }} />
          <div className="grain" />

          <motion.div
            className="absolute inset-0 grid place-items-center"
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              {phase === "leader" ? (
                <motion.div
                  key="leader"
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.25 }}
                  className="relative grid h-56 w-56 place-items-center sm:h-72 sm:w-72"
                >
                  {/* film leader: crosshair, rings and a sweeping hand */}
                  <span className="absolute inset-0 rounded-full border border-white/20" />
                  <span className="absolute inset-6 rounded-full border border-white/10" />
                  <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-white/15" />
                  <span className="leader-sweep absolute inset-0 rounded-full" />
                  <motion.span
                    key={count}
                    initial={{ opacity: 0, scale: 1.4 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className="relative font-display text-[9rem] leading-none text-studio sm:text-[11rem]"
                  >
                    {count}
                  </motion.span>
                </motion.div>
              ) : (
                <motion.div key="title" className="flex flex-col items-center px-6 text-center">
                  <motion.img
                    src="/brand/logo-mark.png"
                    alt=""
                    initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="logo-glow h-28 w-28 sm:h-36 sm:w-36"
                  />
                  <div className="mt-6 flex overflow-hidden">
                    {"RHYTHM".split("").map((c, i) => (
                      <motion.span
                        key={i}
                        initial={{ y: "110%" }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.6, delay: 0.25 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                        className="font-display text-7xl tracking-[0.08em] text-story sm:text-9xl"
                      >
                        {c}
                      </motion.span>
                    ))}
                  </div>
                  <motion.span
                    initial={{ opacity: 0, letterSpacing: "0.1em" }}
                    animate={{ opacity: 1, letterSpacing: "0.6em" }}
                    transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-2 pl-[0.6em] text-xs font-semibold uppercase text-studio/80 sm:text-sm"
                  >
                    StoryWorks
                  </motion.span>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.95 }}
                    className="accent-serif mt-6 text-xl text-studio/70 sm:text-2xl"
                  >
                    Where stories find their own rhythm
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShow(false);
            }}
            className="absolute bottom-6 right-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-studio/40 transition hover:text-studio"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Global film overlay: grain, vignette and a scroll progress line     */
/* ------------------------------------------------------------------ */

export function FilmOverlay() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-story shadow-[0_0_12px_#b92332]"
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 z-[55] overflow-hidden max-lg:hidden" aria-hidden="true">
        <div className="grain !opacity-[0.045]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Custom cursor (fine pointers only)                                  */
/* ------------------------------------------------------------------ */

export function Cursor() {
  const [enabled] = useState(
    () => isBrowser && window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion(),
  );
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // tight spring: the ring trails the pointer by a hair, never lags behind it
  const rx = useSpring(x, { stiffness: 1400, damping: 70, mass: 0.2 });
  const ry = useSpring(y, { stiffness: 1400, damping: 70, mass: 0.2 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button, [data-cursor], input, textarea, select, label");
      setHover(!!el);
      setLabel(el?.dataset.cursor ?? "");
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 88 : hover ? 52 : 30;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 rounded-full bg-story" />
      </motion.div>
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.span
          animate={{ width: size, height: size, scale: down ? 0.85 : 1 }}
          transition={{ type: "spring", stiffness: 600, damping: 32 }}
          className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] text-white ${
            label ? "border-story bg-story/90 backdrop-blur-sm" : hover ? "border-story bg-story/10" : "border-white/40"
          }`}
        >
          {label}
        </motion.span>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Running SMPTE-style timecode                                        */
/* ------------------------------------------------------------------ */

export function Timecode({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const start = performance.now();
    const pad = (n: number) => String(n).padStart(2, "0");
    const tick = () => {
      const total = Math.floor(((performance.now() - start) / 1000) * 24);
      const f = total % 24;
      const s = Math.floor(total / 24) % 60;
      const m = Math.floor(total / 1440) % 60;
      const h = Math.floor(total / 86400);
      if (ref.current) ref.current.textContent = `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
    };
    tick();
    const id = setInterval(tick, 84);
    return () => clearInterval(id);
  }, []);
  return (
    <span ref={ref} className={`font-mono tabular-nums ${className}`}>
      00:00:00:00
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Camera viewfinder frame (corner brackets + HUD)                     */
/* ------------------------------------------------------------------ */

export function Viewfinder({ className = "", label = "CAM A" }: { className?: string; label?: string }) {
  const corner = "absolute h-6 w-6 border-studio/50 sm:h-9 sm:w-9";
  return (
    <div className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <span className={`${corner} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${corner} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${corner} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${corner} bottom-0 right-0 border-b-2 border-r-2`} />
      <div className="absolute left-4 top-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/70 sm:left-12 sm:top-3">
        <span className="h-2 w-2 animate-rec rounded-full bg-story shadow-[0_0_10px_#b92332]" />
        Rec
      </div>
      <div className="absolute right-4 top-3 text-[10px] tracking-[0.2em] text-studio/70 sm:right-12">
        <Timecode />
      </div>
      <div className="absolute bottom-3 left-4 hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/50 sm:left-12 sm:block">
        4K &middot; 24 fps &middot; 2.39:1
      </div>
      <div className="absolute bottom-3 right-4 hidden text-[10px] font-semibold uppercase tracking-[0.25em] text-studio/50 sm:right-12 sm:block">
        {label}
      </div>
      {/* centre focus mark */}
      <span className="absolute left-1/2 top-1/2 hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 sm:block">
        <span className="absolute inset-x-0 top-1/2 h-px bg-studio/25" />
        <span className="absolute inset-y-0 left-1/2 w-px bg-studio/25" />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Masked line reveal for big headings                                 */
/* ------------------------------------------------------------------ */

export function MaskLine({
  children,
  delay = 0,
  play = true,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  play?: boolean;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%", rotate: 2 }}
        animate={play ? { y: 0, rotate: 0 } : { y: "110%", rotate: 2 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Projector dust: slow floating specks caught in the light            */
/* ------------------------------------------------------------------ */

export function Dust({ className = "", count = 70 }: { className?: string; count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersReducedMotion() || isCoarsePointer()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const ps = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -(Math.random() * 0.00022 + 0.00004),
      t: Math.random() * Math.PI * 2,
      red: Math.random() < 0.25,
    }));
    let id = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx;
        p.y += p.vy;
        p.t += 0.02;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        const a = 0.25 + Math.sin(p.t) * 0.2;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.red ? `rgba(214,52,71,${a + 0.15})` : `rgba(255,240,230,${a})`;
        ctx.fill();
      }
      id = requestAnimationFrame(draw);
    };
    id = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(id);
      ro.disconnect();
    };
  }, [count]);
  return <canvas ref={ref} className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
