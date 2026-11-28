import PageHero from "@/components/PageHero";
import Marquee from "@/components/Marquee";
import { Reveal, SectionHeading } from "@/components/ui";
import { Testimonials, CTA } from "@/components/Sections";
import { clients, industries } from "@/data/site";

function Monogram({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
  return (
    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink font-display text-xl font-extrabold text-studio ring-1 ring-white/10 transition group-hover:bg-story group-hover:ring-story">
      {initials}
    </span>
  );
}

export default function Clients() {
  return (
    <>
      <PageHero
        eyebrow="Our clients"
        title={
          <>
            Brands we are proud to <span className="text-story">tell stories for.</span>
          </>
        }
        text="Restaurants, hotels, clinics, retailers, schools, founders and event companies. Different industries, one shared goal: to be remembered."
      />

      <Marquee className="border-y border-white/5 py-6" items={clients.map((c) => c.name)} />

      <section className="container-x py-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clients.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.04}>
              <div className="card-surface group flex items-center gap-5 p-5 transition hover:border-story/50">
                <Monogram name={c.name} />
                <div>
                  <p className="font-display text-xl font-bold text-studio">{c.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-ash">{c.industry}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-studio/30">
          Client logos are shown as monograms until brand assets are approved for publication.
        </p>
      </section>

      <section className="bg-charcoal/40 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industries"
            title={
              <>
                What we solve, <span className="text-story">industry by industry.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Reveal key={ind.name} delay={i * 0.05}>
                <div className="card-surface h-full p-7">
                  <span className="font-display text-base font-bold text-story">0{i + 1}</span>
                  <h3 className="mt-3 font-display text-3xl font-bold text-studio">{ind.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ash">{ind.need}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA title="Join the roster." text="If your business has a story worth telling, we would love to hear it." />
    </>
  );
}
