import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, Button } from "@/components/ui";
import { CTA } from "@/components/Sections";
import { caseStudies, img } from "@/data/site";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const idx = caseStudies.findIndex((c) => c.slug === slug);
  if (idx === -1) return <Navigate to="/case-studies" replace />;
  const cs = caseStudies[idx];
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <section className="relative overflow-hidden pt-28 sm:pt-32">
        <div className="container-x">
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-ash transition hover:text-studio">
            <ArrowLeft className="h-4 w-4" /> All case studies
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="eyebrow">{cs.industry}</span>
            <span className="text-xs text-studio/40">&middot;</span>
            <span className="text-xs uppercase tracking-[0.2em] text-ash">{cs.client}</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="h-display mt-6 max-w-4xl text-5xl sm:text-7xl lg:text-8xl"
          >
            {cs.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg text-ash"
          >
            {cs.summary}
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="container-x mt-12"
        >
          <div className="overflow-hidden rounded-3xl">
            <img src={img(cs.seed, 1800, 900)} alt={cs.title} className="aspect-[16/9] w-full object-cover sm:aspect-[2/1]" />
          </div>
        </motion.div>
      </section>

      {/* Results */}
      <section className="container-x py-16">
        <Reveal>
          <div className="grid gap-4 rounded-3xl bg-story p-8 sm:grid-cols-3 sm:p-12">
            {cs.results.map((r) => (
              <div key={r.label} className="text-center sm:text-left">
                <p className="h-display text-6xl text-white sm:text-7xl">{r.value}</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/75">{r.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Body */}
      <section className="container-x grid gap-12 pb-24 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <Reveal className="card-surface sticky top-28 p-7">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Project</h3>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-ash">Client</dt>
                <dd className="font-semibold text-studio">{cs.client}</dd>
              </div>
              <div>
                <dt className="text-ash">Industry</dt>
                <dd className="font-semibold text-studio">{cs.industry}</dd>
              </div>
              <div>
                <dt className="text-ash">Services</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {cs.services.map((s) => (
                    <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-studio/70">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <div className="mt-8">
              <Button to="/contact" className="w-full">
                Start a similar project
              </Button>
            </div>
          </Reveal>
        </aside>

        <div className="space-y-16 lg:col-span-8">
          <Reveal>
            <span className="eyebrow">The challenge</span>
            <p className="mt-5 text-xl leading-relaxed text-studio/90">{cs.challenge}</p>
          </Reveal>
          <Reveal>
            <span className="eyebrow">Our approach</span>
            <ol className="mt-6 space-y-5">
              {cs.approach.map((a, i) => (
                <li key={i} className="flex gap-5">
                  <span className="font-display text-3xl font-extrabold text-story">0{i + 1}</span>
                  <p className="pt-1 leading-relaxed text-studio/85">{a}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="grid gap-4 sm:grid-cols-2">
            <img src={img(`${cs.seed}-a`, 800, 1000)} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <img src={img(`${cs.seed}-b`, 800, 1000)} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
          </Reveal>
          {cs.quote && (
            <Reveal>
              <figure className="card-surface p-8 sm:p-10">
                <Quote className="h-8 w-8 text-story" />
                <blockquote className="mt-5 font-display text-3xl font-semibold leading-snug text-studio sm:text-4xl">
                  &ldquo;{cs.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm text-ash">
                  <span className="font-semibold text-studio">{cs.quote.name}</span> &middot; {cs.quote.role}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* Next */}
      <section className="container-x pb-16">
        <Reveal>
          <Link
            to={`/case-studies/${next.slug}`}
            className="card-surface group flex items-center justify-between gap-6 p-7 transition hover:border-story/50 sm:p-10"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Next case study</p>
              <h3 className="h-display mt-3 text-3xl text-studio sm:text-5xl">{next.title}</h3>
              <p className="mt-2 text-sm text-ash">{next.client}</p>
            </div>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/15 transition group-hover:border-story group-hover:bg-story">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </Reveal>
      </section>

      <CTA />
    </>
  );
}
