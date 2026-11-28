import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, Play, ArrowUpRight } from "lucide-react";
import { Button, Reveal, SectionHeading } from "@/components/ui";
import { StatsBand, Testimonials, CTA } from "@/components/Sections";
import ServiceIcon from "@/components/ServiceIcon";
import { useIntroDone, useIsMobile, Viewfinder, MaskLine, Dust } from "@/components/Cinema";
import LensLogo from "@/components/LensLogo";
import Marquee from "@/components/Marquee";
import PortfolioCard from "@/components/PortfolioCard";
import { brand, values, services, portfolio, industries, process, img, caseStudies } from "@/data/site";

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const isMobile = useIsMobile();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lensY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const lensScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const barScale = useTransform(scrollYProgress, [0, 1], [0.43, 1]);

  const t = (d: number) => ({ duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const });

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden pb-[calc(6vh+3rem)] pt-28 lg:pt-24">
      {/* backdrop: deep red falloff, projector beam, dust in the light */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_50%,#3a0d14_0%,#160a0c_38%,#0b0b0b_70%)]" />
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 2.4, delay: 0.2 }}
          className="absolute -top-[20%] right-[5%] h-[140%] w-[70%] origin-top max-lg:hidden bg-[conic-gradient(from_180deg_at_70%_0%,transparent_42%,rgba(255,235,225,0.07)_49%,rgba(255,235,225,0.02)_53%,transparent_58%)] blur-md"
        />
        <Dust className="opacity-80" />
        <div className="absolute -left-40 bottom-0 h-[480px] w-[480px] rounded-full bg-story/15 blur-[160px] max-lg:hidden" />
        {/* anamorphic lens flare */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={ready ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-story/60 to-transparent shadow-[0_0_30px_6px_rgba(185,35,50,0.3)]"
        />
        <div className="grain" />
      </div>

      {/* letterbox bars that deepen as you scroll */}
      <motion.div style={{ scaleY: barScale, originY: 0 }} className="absolute inset-x-0 top-0 z-10 h-[14vh] bg-black" />
      <motion.div style={{ scaleY: barScale, originY: 1 }} className="absolute inset-x-0 bottom-0 z-10 h-[14vh] bg-black" />

      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.6 }}
          className="absolute inset-x-8 bottom-[calc(6vh+1rem)] top-[calc(6vh+6rem)]"
        >
          <Viewfinder className="inset-0" label="Scene 01 &middot; Take 01" />
        </motion.div>
      )}

      {/* mobile: a still logo behind the type (the animated lens is desktop only) */}
      {isMobile && (
        <img
          src="/brand/logo-mark.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[30%] w-[100vw] max-w-[520px] -translate-x-1/2 -translate-y-1/2 opacity-[0.13]"
        />
      )}

      <div className="container-x relative z-20 grid items-center gap-6 lg:grid-cols-12">
        <motion.div style={{ y, opacity }} className="lg:col-span-7">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={t(0.1)} className="eyebrow">
            Content &middot; Shooting &middot; Editing &middot; Brand Building
          </motion.span>

          <h1 className="h-display mt-6 text-[15.5vw] text-studio sm:text-[7.5rem] lg:text-[6.25rem] xl:text-[7.25rem]">
            <MaskLine play={ready} delay={0.2}>Where Stories</MaskLine>
            <MaskLine play={ready} delay={0.32}>Find Their Own</MaskLine>
            <MaskLine play={ready} delay={0.44} className="-mt-[0.06em] text-story">
              Rhythm.
            </MaskLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={t(0.9)}
            className="mt-8 max-w-xl text-base leading-relaxed text-studio/75 sm:text-lg"
          >
            We craft compelling digital narratives that elevate brands: content writing, shooting, editing, posting and
            boosting, brand building, podcasts and production support, all under one roof.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={t(1.05)}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button to="/contact">Start a Project</Button>
            <Link
              to="/portfolio"
              data-cursor="Play"
              className="group inline-flex items-center gap-3 rounded-full py-3 pl-1 pr-5 text-sm font-semibold text-studio"
            >
              <span className="relative grid h-12 w-12 place-items-center rounded-full border border-white/25 transition group-hover:border-story group-hover:bg-story">
                <span className="absolute inset-0 animate-ping rounded-full border border-story/40" />
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              </span>
              Watch the reel
            </Link>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: lensY, scale: lensScale }} className="hidden lg:col-span-5 lg:block">
          <div className="ml-auto w-full max-w-[min(38vw,68vh)]">{!isMobile && <LensLogo ready={ready} />}</div>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6 }}
        className="absolute bottom-[calc(6vh+1.5rem)] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-studio/40 sm:flex"
      >
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
}

function Intro() {
  return (
    <section id="intro" className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Who we are"
            title={
              <>
                About our <span className="text-story">company.</span>
              </>
            }
            text={brand.about}
          />
          <ul className="mt-8 space-y-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={0.05 * i}>
                <li className="flex gap-4">
                  <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-md border border-story text-story">&#10003;</span>
                  <p className="text-sm leading-relaxed text-ash">
                    <span className="font-semibold text-studio">{v.title}:</span> {v.text}
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
            <Button to="/about" variant="ghost">
              Our story
            </Button>
            <Button to="/services" variant="ghost">
              What we do
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="relative lg:col-span-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 overflow-hidden rounded-2xl">
              <img src={img("rs-studio-a", 800, 1000)} alt="On set during a brand shoot" className="aspect-[4/5] w-full object-cover" loading="lazy" />
            </div>
            <div className="col-span-5 flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl">
                <img src={img("rs-studio-b", 600, 600)} alt="Editing suite" className="aspect-square w-full object-cover" loading="lazy" />
              </div>
              <div className="card-surface flex flex-1 flex-col justify-center p-5">
                <p className="h-display text-5xl text-story">30s</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ash">to win attention</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-story p-5 text-white shadow-2xl sm:block">
            <p className="text-xs uppercase tracking-[0.25em] text-white/70">Based in</p>
            <p className="font-display text-2xl font-bold">{brand.address}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedWork() {
  const featured = portfolio.slice(0, 6);
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured work"
            title={
              <>
                Reels, films and campaigns <span className="text-story">built to be shared.</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <Button to="/portfolio" variant="ghost">
              View full portfolio
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item, i) => (
            <PortfolioCard
              key={item.id}
              item={item}
              span={i === 0 || i === 3 ? "lg:col-span-2" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReelCard({ s, className }: { s: (typeof services)[number]; className: string }) {
  return (
    <Link
      to={`/services#${s.id}`}
      data-cursor="Explore"
      className={`group relative flex shrink-0 flex-col overflow-hidden rounded-md bg-charcoal ${className}`}
    >
      <img
        src={img(`rs-service-${s.id}`, 800, 900)}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-50 grayscale lg:transition lg:duration-700 lg:group-hover:scale-105 lg:group-hover:opacity-70 lg:group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
      <div className="relative flex items-center justify-between p-6">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-story text-white shadow-[0_0_30px_-6px_#b92332]">
          <ServiceIcon name={s.icon} />
        </span>
        <span className="font-mono text-xs tracking-[0.2em] text-studio/50">RS-{s.index}</span>
      </div>
      <div className="relative mt-auto p-6">
        <span className="font-display text-8xl leading-none text-story/25">{s.index}</span>
        <h3 className="mt-2 font-display text-4xl text-studio">{s.title}</h3>
        <p className="mt-2 text-sm font-medium text-story">{s.tagline}</p>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ash">{s.description}</p>
      </div>
    </Link>
  );
}

/** Touch devices: a plain swipeable row. No scroll-jacking, no scroll-linked animation. */
function ServicesSwipe() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="container-x">
        <span className="eyebrow">Our services</span>
        <h2 className="h-display mt-4 text-4xl text-studio sm:text-5xl">
          Seven ways we bring <span className="text-story">your story to life.</span>
        </h2>
      </div>
      <div className="mt-8">
        <div className="sprockets" />
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain bg-[#070707] px-5 py-3 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {services.map((s) => (
            <ReelCard key={s.id} s={s} className="h-[400px] w-[78vw] max-w-[360px] snap-center" />
          ))}
          <Link
            to="/services"
            className="grid h-[400px] w-[60vw] max-w-[280px] shrink-0 snap-center place-items-center rounded-md border border-dashed border-white/15"
          >
            <span className="text-center">
              <span className="block font-display text-4xl text-studio">All services</span>
              <ArrowUpRight className="mx-auto mt-4 h-8 w-8 text-story" />
            </span>
          </Link>
        </div>
        <div className="sprockets" />
      </div>
      <p className="container-x mt-4 text-[10px] uppercase tracking-[0.3em] text-ash">Swipe to explore &rarr;</p>
    </section>
  );
}

/** Services as a 35mm film strip that scrolls sideways while you scroll down. */
function ServicesReelPinned() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [frame, setFrame] = useState(1);

  useLayoutEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setFrame(Math.min(services.length, Math.floor(v * services.length) + 1));
  });

  return (
    <section ref={section} style={{ height: `calc(100svh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(185,35,50,0.12),transparent_60%)]" />
        <span className="text-outline pointer-events-none absolute -bottom-10 left-0 whitespace-nowrap font-display text-[22vw] font-extrabold leading-none">
          SERVICES
        </span>

        <div className="container-x relative flex items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Our services</span>
            <h2 className="h-display mt-4 text-4xl text-studio sm:text-5xl lg:text-6xl">
              Seven ways we bring <br className="hidden sm:block" />
              <span className="text-story">your story to life.</span>
            </h2>
          </div>
          <div className="hidden shrink-0 text-right sm:block">
            <p className="font-display text-6xl font-extrabold text-studio">
              {String(frame).padStart(2, "0")}
              <span className="text-studio/30"> / {String(services.length).padStart(2, "0")}</span>
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-ash">Frame</p>
          </div>
        </div>

        <div className="relative mt-8">
          <div className="sprockets" />
          <motion.div ref={track} style={{ x }} className="flex w-max gap-3 bg-[#070707] px-5 py-3 sm:px-8 lg:px-12">
            {services.map((s) => (
              <ReelCard key={s.id} s={s} className="h-[48vh] max-h-[440px] min-h-[320px] w-[78vw] sm:w-[400px]" />
            ))}
            <Link
              to="/services"
              data-cursor="All"
              className="group relative grid h-[48vh] max-h-[440px] min-h-[320px] w-[60vw] shrink-0 place-items-center rounded-md border border-dashed border-white/15 sm:w-[300px]"
            >
              <span className="text-center">
                <span className="block font-display text-4xl font-bold text-studio transition group-hover:text-story">All services</span>
                <ArrowUpRight className="mx-auto mt-4 h-8 w-8 text-story transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </Link>
          </motion.div>
          <div className="sprockets" />
        </div>

        <div className="container-x relative mt-8">
          <div className="h-px w-full bg-white/10">
            <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-story" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesReel() {
  const isMobile = useIsMobile();
  return isMobile ? <ServicesSwipe /> : <ServicesReelPinned />;
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-charcoal/40 py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_right,rgba(185,35,50,0.12),transparent_60%)]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="How we work"
          align="center"
          title={
            <>
              Our simple <span className="text-story">4-step process.</span>
            </>
          }
          text="Every project is shot like a production: four scenes, from the first brief to measurable growth."
        />
        <ol className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1}>
              <li className="group relative h-full">
                {/* clapperboard arm that snaps shut on hover */}
                <div className="relative h-8">
                  <div className="clapper-stripes absolute inset-0 origin-bottom-left -rotate-[10deg] rounded-t-md transition-transform duration-300 ease-out group-hover:rotate-0" />
                </div>
                <div className="clapper-stripes is-red h-6" />
                <div className="rounded-b-xl border border-t-0 border-white/10 bg-ink p-6">
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 text-[9px] uppercase tracking-[0.2em] text-ash">
                    <span className="bg-ink px-2 py-1.5">Scene</span>
                    <span className="bg-ink px-2 py-1.5">Take</span>
                    <span className="bg-ink px-2 py-1.5">Roll</span>
                    <span className="bg-ink px-2 py-1.5 font-display text-lg font-extrabold text-story">{p.step}</span>
                    <span className="bg-ink px-2 py-1.5 font-display text-lg font-extrabold text-studio">01</span>
                    <span className="bg-ink px-2 py-1.5 font-display text-lg font-extrabold text-studio">RS</span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold text-studio">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ash">{p.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Who we work with"
            title={
              <>
                Every industry has a story. <span className="text-story">We find yours.</span>
              </>
            }
            text="From a biryani kitchen to a boutique hotel to a dental clinic, we learn the business first and the content follows."
          />
          <Reveal delay={0.15} className="mt-8">
            <Button to="/clients" variant="ghost">
              Meet our clients
            </Button>
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <ul className="divide-y divide-white/5 border-y border-white/5">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.04}>
                <li className="group flex items-center justify-between gap-6 py-5">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-base font-bold text-story">0{i + 1}</span>
                    <span className="font-display text-3xl font-bold text-studio transition group-hover:text-story sm:text-4xl">
                      {ind.name}
                    </span>
                  </div>
                  <span className="hidden text-right text-sm text-ash sm:block">{ind.need}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function CaseStudyFeature() {
  const cs = caseStudies[0];
  return (
    <section className="container-x py-12 sm:py-16">
      <Reveal>
        <Link
          to={`/case-studies/${cs.slug}`}
          data-cursor="Read"
          className="group relative block overflow-hidden rounded-3xl"
        >
          <img
            src={img(cs.seed, 1600, 900)}
            alt={cs.title}
            className="aspect-[16/11] w-full object-cover transition-transform duration-1000 group-hover:scale-105 sm:aspect-[21/9]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14">
            <span className="eyebrow">Case study &middot; {cs.industry}</span>
            <h3 className="h-display mt-4 max-w-2xl text-4xl text-studio sm:text-6xl">{cs.title}</h3>
            <div className="mt-6 flex flex-wrap gap-8">
              {cs.results.map((r) => (
                <div key={r.label}>
                  <p className="font-display text-4xl font-extrabold text-story">{r.value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-studio/60">{r.label}</p>
                </div>
              ))}
            </div>
            <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-studio">
              Read the story <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee
        className="border-y border-white/5 py-6"
        items={["Content Writing", "Shooting", "Editing", "Posting & Boosting", "Brand Building", "Podcasts", "Production Support"]}
      />
      <Intro />
      <StatsBand />
      <ServicesReel />
      <FeaturedWork />
      <CaseStudyFeature />
      <Process />
      <Industries />
      <Testimonials />
      <CTA />
    </>
  );
}
