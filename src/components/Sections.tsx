import { Quote } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal, Counter, Button, SectionHeading } from "@/components/ui";
import ServiceIcon from "@/components/ServiceIcon";
import { stats, testimonials, services, brand } from "@/data/site";

/* ---------- Stats band ---------- */
export function StatsBand() {
  return (
    <section className="relative border-y border-white/5 bg-charcoal/40">
      <div className="container-x grid grid-cols-2 divide-white/5 py-12 lg:grid-cols-4 lg:divide-x">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="px-4 py-4 text-center lg:py-0">
            <p className="h-display text-5xl text-studio sm:text-6xl lg:text-7xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-ash">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Services grid ---------- */
export function ServicesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => (
        <Reveal key={s.id} delay={i * 0.06}>
          <Link
            to={`/services#${s.id}`}
            className="card-surface group relative flex h-full flex-col overflow-hidden p-7 transition-colors duration-500 hover:border-story/50"
          >
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-story/0 blur-3xl transition-all duration-700 group-hover:bg-story/25" />
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-story/10 text-story ring-1 ring-story/20 transition group-hover:bg-story group-hover:text-white">
                <ServiceIcon name={s.icon} />
              </span>
              <span className="font-display text-base font-bold text-studio/30">{s.index}</span>
            </div>
            <h3 className="mt-6 font-display text-3xl font-bold text-studio">{s.title}</h3>
            <p className="mt-2 text-sm font-medium text-story">{s.tagline}</p>
            {!compact && <p className="mt-4 text-sm leading-relaxed text-ash">{s.description}</p>}
            <span className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.25em] text-studio/50 transition group-hover:text-studio">
              Explore
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

/* ---------- Testimonials ---------- */
export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="Client voices"
          title={
            <>
              Stories our clients <span className="text-story">tell about us.</span>
            </>
          }
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="card-surface flex h-full flex-col p-8">
                <Quote className="h-8 w-8 text-story" />
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-studio/90">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 border-t border-white/5 pt-5">
                  <p className="font-semibold text-studio">{t.name}</p>
                  <p className="text-sm text-ash">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Big CTA ---------- */
export function CTA({
  title = "Ready to tell your story?",
  text = "Book a free 30-minute consultation. We will look at your brand, your audience and your goals, and show you what your first 90 days could look like.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="container-x pb-24 sm:pb-32">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-story px-8 py-16 text-center sm:px-16 sm:py-24">
          <div className="grain" />
          <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-drift max-lg:hidden" />
          <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-ink/30 blur-3xl max-lg:hidden" />
          <img
            src="/brand/logo-mark-dark.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[-6%] top-1/2 hidden h-[140%] -translate-y-1/2 animate-spin-slower opacity-[0.14] lg:block"
          />
          <div className="relative">
            <h2 className="h-display mx-auto max-w-3xl text-5xl text-white sm:text-6xl lg:text-7xl">{title}</h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{text}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to="/contact" variant="light">
                Start a Project
              </Button>
              <Button
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent("Hi Rhythm StoryWorks, I would like to discuss a project.")}`}
                variant="ghost"
                className="border-white/40 text-white hover:border-white hover:text-white"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
