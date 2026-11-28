import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/ui";
import { CTA } from "@/components/Sections";
import { caseStudies, img } from "@/data/site";

export default function CaseStudies() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            The story behind <span className="text-story">the numbers.</span>
          </>
        }
        text="How we turned briefs into campaigns, and campaigns into footfall, bookings, enquiries and revenue."
      />

      <section className="container-x space-y-6 pb-24">
        {caseStudies.map((cs, i) => (
          <Reveal key={cs.slug} delay={i * 0.05}>
            <Link
              to={`/case-studies/${cs.slug}`}
              className="card-surface group grid overflow-hidden transition hover:border-story/50 lg:grid-cols-12"
            >
              <div className="relative overflow-hidden lg:col-span-5">
                <img
                  src={img(cs.seed, 1000, 750)}
                  alt={cs.title}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal/60 opacity-0 lg:opacity-100" />
              </div>
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="eyebrow">{cs.industry}</span>
                    <span className="text-xs text-studio/40">&middot;</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-ash">{cs.client}</span>
                  </div>
                  <h2 className="h-display mt-5 text-4xl text-studio sm:text-5xl">{cs.title}</h2>
                  <p className="mt-4 leading-relaxed text-ash">{cs.summary}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.services.map((s) => (
                      <span key={s} className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-studio/60">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
                  <div className="flex flex-wrap gap-8">
                    {cs.results.slice(0, 2).map((r) => (
                      <div key={r.label}>
                        <p className="font-display text-4xl font-extrabold text-story">{r.value}</p>
                        <p className="text-xs uppercase tracking-[0.2em] text-ash">{r.label}</p>
                      </div>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-studio">
                    Read case study
                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      <CTA title="Your case study starts here." text="Every result above started with a conversation. Let's have yours." />
    </>
  );
}
