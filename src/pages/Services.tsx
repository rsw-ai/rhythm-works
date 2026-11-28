import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceIcon from "@/components/ServiceIcon";
import { Reveal, SectionHeading, Button } from "@/components/ui";
import { CTA } from "@/components/Sections";
import { getLenis } from "@/components/Cinema";
import { services, img } from "@/data/site";

const packages = [
  {
    name: "Starter Rhythm",
    for: "Small businesses starting on Instagram",
    items: ["8 reels per month", "12 static posts", "Captions and hashtags", "Monthly performance summary"],
  },
  {
    name: "Growth Rhythm",
    for: "Brands ready to scale their audience",
    items: ["16 reels per month", "Full Instagram and Facebook management", "Paid promotion management", "Bi-weekly strategy calls", "Monthly analytics report"],
    featured: true,
  },
  {
    name: "Signature Story",
    for: "Launches, campaigns and brand films",
    items: ["Campaign concept and script", "Cinematic brand film", "Photography library", "Branding and creative direction", "Multi-platform rollout"],
  },
];

export default function Services() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (!el) return;
    const id = setTimeout(() => {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -100, duration: 1.4 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => clearTimeout(id);
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything a brand needs to be <span className="text-story">seen, heard and remembered.</span>
          </>
        }
        text="Seven services under one roof. Use one, or let us run your content end to end, from raw concept to final post-production and beyond."
      >
        <div className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-studio/70 transition hover:border-story hover:text-studio"
            >
              {s.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="container-x space-y-6 pb-24">
        {services.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal key={s.id}>
              <article
                id={s.id}
                className="card-surface grid scroll-mt-28 gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-12 lg:items-center"
              >
                <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-story text-white shadow-[0_0_40px_-10px_#b92332]">
                      <ServiceIcon name={s.icon} className="h-7 w-7" />
                    </span>
                    <span className="font-display text-base font-bold uppercase tracking-[0.3em] text-studio/40">
                      Service {s.index}
                    </span>
                  </div>
                  <h2 className="h-display mt-6 text-4xl text-studio sm:text-5xl lg:text-6xl">{s.title}</h2>
                  <p className="mt-3 text-lg font-medium text-story">{s.tagline}</p>
                  <p className="mt-5 leading-relaxed text-ash">{s.description}</p>
                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm text-studio/85">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-story/15 text-story">
                          <Check className="h-3 w-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button to={`/contact?service=${encodeURIComponent(s.title)}`}>
                      <span className="sm:hidden">Enquire now</span>
                      <span className="hidden sm:inline">Enquire about {s.title}</span>
                    </Button>
                  </div>
                </div>
                <div className={`lg:col-span-6 ${flip ? "lg:order-1" : ""}`}>
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={img(`rs-service-${s.id}`, 1000, 750)}
                      alt={s.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-story/30 to-transparent mix-blend-multiply" />
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </section>

      {/* Packages */}
      <section className="bg-charcoal/40 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Engagement models"
            align="center"
            title={
              <>
                Pick a rhythm that <span className="text-story">fits your business.</span>
              </>
            }
            text="Every engagement is scoped to your goals. These are starting points, not fixed menus."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.08}>
                <div
                  className={`relative flex h-full flex-col rounded-3xl p-8 ${
                    p.featured
                      ? "bg-story text-white shadow-[0_30px_80px_-30px_#b92332]"
                      : "card-surface"
                  }`}
                >
                  {p.featured && (
                    <span className="mb-4 inline-block self-start rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] sm:absolute sm:right-6 sm:top-6 sm:mb-0">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-3xl font-bold">{p.name}</h3>
                  <p className={`mt-2 text-sm ${p.featured ? "text-white/80" : "text-ash"}`}>{p.for}</p>
                  <ul className="mt-8 flex-1 space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-sm">
                        <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-white" : "text-story"}`} />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button to={`/contact?package=${encodeURIComponent(p.name)}`} variant={p.featured ? "light" : "ghost"} className="w-full">
                      Request a quote
                    </Button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-24">
        <CTA title="Not sure where to start?" text="Book a free consultation. We will map your goals to the right mix of services and show you examples from your industry." />
      </div>
    </>
  );
}
