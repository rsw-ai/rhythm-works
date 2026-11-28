import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { nav, brand } from "@/data/site";
import { getLenis } from "@/components/Cinema";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const last = useRef(0);
  const { pathname } = useLocation();
  const { scrollY } = useScroll();

  // Hide while scrolling down, reveal on any scroll up. Never hide near the top.
  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - last.current;
    last.current = y;
    setScrolled(y > 40);
    if (y < 140) setHidden(false);
    else if (delta > 6) setHidden(true);
    else if (delta < -6) setHidden(false);
  });

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    getLenis()?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      getLenis()?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease }}
        className="fixed inset-x-0 top-0 z-[80]"
      >
        {/* soft fade so the bar reads over any footage without a hard edge */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/90 via-ink/50 to-transparent transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="container-x relative flex h-20 items-center justify-between gap-6 lg:h-24">
          {/* Brand */}
          <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label={`${brand.name} home`}>
            <img
              src="/brand/logo-mark.png"
              alt=""
              className="h-10 w-10 transition-transform duration-700 ease-out group-hover:rotate-[360deg] lg:h-11 lg:w-11"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.75rem] leading-[0.85] tracking-[0.06em] text-story">RHYTHM</span>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.45em] text-studio/75">StoryWorks</span>
            </span>
          </Link>

          {/* Floating glass pill */}
          <nav
            aria-label="Primary"
            className="hidden items-center rounded-full border border-white/10 bg-ink/55 p-1.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:flex"
          >
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-4 py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 xl:px-5 ${
                    isActive ? "text-white" : "text-studio/60 hover:text-studio"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-story shadow-[0_0_24px_-4px_#b92332]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={`tel:${brand.phone.replace(/\s/g, "")}`}
              aria-label={`Call ${brand.phone}`}
              className="hidden h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink/40 text-studio/80 backdrop-blur-md transition hover:border-story hover:text-story xl:grid"
            >
              <Phone className="h-4 w-4" />
            </a>
            <Link
              to="/contact"
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-story px-5 py-3 text-[13px] font-semibold text-white shadow-[0_0_32px_-8px_#b92332] sm:inline-flex"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Start a Project</span>
              <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-ink/50 text-studio backdrop-blur-md lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile: full-screen curtain menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[79] flex flex-col bg-ink lg:hidden"
          >
            <div className="grain" />
            <img
              src="/brand/logo-mark.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 opacity-[0.06]"
            />
            <nav aria-label="Mobile" className="container-x relative flex flex-1 flex-col justify-center pt-20">
              {nav.map((item, i) => (
                <div key={item.to} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.6, delay: 0.25 + i * 0.05, ease }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === "/"}
                      className={({ isActive }) =>
                        `group flex items-baseline gap-4 py-1.5 font-display text-5xl tracking-wide sm:text-6xl ${
                          isActive ? "text-story" : "text-studio"
                        }`
                      }
                    >
                      <span className="font-sans text-xs font-semibold text-studio/30">0{i + 1}</span>
                      {item.label}
                    </NavLink>
                  </motion.div>
                </div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="container-x relative space-y-4 pb-8"
            >
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 rounded-full bg-story px-5 py-4 font-semibold text-white"
              >
                Start a Project <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a href={`tel:${brand.phone.replace(/\s/g, "")}`} className="block text-center text-sm text-studio/60">
                {brand.phone} &middot; {brand.email}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
