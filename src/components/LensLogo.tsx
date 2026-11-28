import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { prefersReducedMotion } from "@/components/Cinema";

const RING_TEXT =
  "RHYTHM STORYWORKS • CONTENT WRITING • SHOOTING • EDITING • POSTING & BOOSTING • BRAND BUILDING • PODCASTS • ";

const FOCUS_MARKS = ["∞", "10", "5", "3", "2", "1.5", "1", "0.7"];

/**
 * The RS mark mounted inside a cinema lens: rotating bezel text, tick ring,
 * focus scale, glass reflections, an iris reveal, a periodic light sweep
 * across the logo and a 3D tilt that follows the pointer.
 */
export default function LensLogo({ ready = true, interactive = true }: { ready?: boolean; interactive?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 110, damping: 16 });
  const sry = useSpring(ry, { stiffness: 110, damping: 16 });

  useEffect(() => {
    if (!interactive || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      ry.set(dx * 22);
      rx.set(-dy * 22);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [interactive, rx, ry]);

  const reveal = { duration: 1.4, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div ref={ref} className="relative aspect-square w-full [perspective:1400px]" aria-hidden="true">
      {/* red bloom behind the lens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={ready ? { opacity: 1, scale: 1 } : {}}
        transition={{ ...reveal, duration: 2 }}
        className="absolute inset-[8%] rounded-full bg-story/30 blur-[90px] animate-pulse-slow"
      />

      <motion.div
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, scale: 0.8, rotate: -25 }}
        animate={ready ? { opacity: 1, scale: 1, rotate: 0 } : {}}
        transition={reveal}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <path id="lens-text-path" d="M300,300 m-266,0 a266,266 0 1,1 532,0 a266,266 0 1,1 -532,0" />
            <radialGradient id="lens-glass" cx="42%" cy="38%" r="70%">
              <stop offset="0%" stopColor="#2a1216" />
              <stop offset="45%" stopColor="#140b0d" />
              <stop offset="100%" stopColor="#050505" />
            </radialGradient>
            <linearGradient id="lens-rim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
              <stop offset="35%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="65%" stopColor="rgba(185,35,50,0.5)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.25)" />
            </linearGradient>
            <linearGradient id="lens-barrel" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262626" />
              <stop offset="50%" stopColor="#0d0d0d" />
              <stop offset="100%" stopColor="#1c1c1c" />
            </linearGradient>
          </defs>

          {/* barrel */}
          <circle cx="300" cy="300" r="296" fill="url(#lens-barrel)" />
          <circle cx="300" cy="300" r="296" fill="none" stroke="url(#lens-rim)" strokeWidth="2.5" />
          <circle cx="300" cy="300" r="248" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

          {/* rotating bezel text */}
          <g className="animate-spin-slow" style={{ transformOrigin: "300px 300px" }}>
            <text
              fill="rgba(255,255,255,0.6)"
              fontSize="13"
              fontWeight="600"
              fontFamily="Inter, sans-serif"
              letterSpacing="4"
            >
              <textPath href="#lens-text-path" textLength="1660" lengthAdjust="spacing">
                {RING_TEXT}
              </textPath>
            </text>
          </g>

          {/* knurled grip ring, counter-rotating */}
          <g className="animate-spin-slower" style={{ transformOrigin: "300px 300px" }}>
            {Array.from({ length: 180 }).map((_, i) => {
              const major = i % 15 === 0;
              return (
                <line
                  key={i}
                  x1="300"
                  y1={300 - 244}
                  x2="300"
                  y2={300 - 244 + (major ? 18 : 8)}
                  stroke={major ? "#d63447" : "rgba(255,255,255,0.22)"}
                  strokeWidth={major ? 2.5 : 1}
                  transform={`rotate(${i * 2} 300 300)`}
                />
              );
            })}
          </g>

          {/* focus distance scale (static, like a real lens) */}
          {FOCUS_MARKS.map((m, i) => {
            const a = (-70 + i * 20) * (Math.PI / 180);
            const r = 206;
            return (
              <text
                key={m}
                x={300 + Math.sin(a) * r}
                y={300 - Math.cos(a) * r + 4}
                textAnchor="middle"
                fontSize="11"
                fontFamily="Inter, sans-serif"
                fontWeight="600"
                fill={i === 0 ? "#d63447" : "rgba(255,255,255,0.45)"}
              >
                {m}
              </text>
            );
          })}
          <polygon points="300,72 294,62 306,62" fill="#d63447" />

          {/* front glass */}
          <circle cx="300" cy="300" r="190" fill="url(#lens-glass)" />
          <circle cx="300" cy="300" r="190" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
          <circle cx="300" cy="300" r="182" fill="none" stroke="rgba(185,35,50,0.35)" strokeWidth="1" />
          <circle cx="300" cy="300" r="150" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        </svg>

        {/* iris opens to reveal the mark */}
        <motion.div
          initial={{ clipPath: "circle(0% at 50% 50%)" }}
          animate={ready ? { clipPath: "circle(50% at 50% 50%)" } : {}}
          transition={{ duration: 1.3, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
          style={{ transform: "translateZ(70px)" }}
          className="absolute inset-[23%]"
        >
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(185,35,50,0.5)_0%,rgba(185,35,50,0.18)_45%,transparent_70%)]" />
          <img src="/brand/logo-mark.png" alt="" className="relative h-full w-full" />
          <div className="logo-shine absolute inset-0" />
        </motion.div>

        {/* glass glare + coating reflections */}
        <div
          style={{ transform: "translateZ(40px)" }}
          className="pointer-events-none absolute inset-[18.5%] rounded-full bg-[radial-gradient(ellipse_at_28%_22%,rgba(255,255,255,0.22),transparent_38%),radial-gradient(ellipse_at_75%_80%,rgba(185,35,50,0.25),transparent_40%)]"
        />
        <div
          style={{ transform: "translateZ(45px)" }}
          className="pointer-events-none absolute inset-[18.5%] rounded-full border-t-2 border-white/10 [mask-image:linear-gradient(to_bottom,black,transparent_45%)]"
        />
      </motion.div>
    </div>
  );
}
