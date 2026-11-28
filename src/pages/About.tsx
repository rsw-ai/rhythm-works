import PageHero from "@/components/PageHero";
import { Reveal, SectionHeading, Button } from "@/components/ui";
import { StatsBand, CTA } from "@/components/Sections";
import { brand, values, process, img } from "@/data/site";

const team = [
  { name: "Creative Director", role: "Story, concept and brand direction", seed: "rs-team-1" },
  { name: "Head of Production", role: "Shoot planning and cinematography", seed: "rs-team-2" },
  { name: "Lead Video Editor", role: "Pace, sound and colour", seed: "rs-team-3" },
  { name: "Social Media Manager", role: "Calendars, captions and community", seed: "rs-team-4" },
  { name: "Brand Designer", role: "Identity systems and campaign design", seed: "rs-team-5" },
  { name: "Photographer", role: "Product, food and lifestyle stills", seed: "rs-team-6" },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built on rhythm. <span className="text-story">Driven by story.</span>
          </>
        }
        text={brand.about}
      />

      {/* Story */}
      <section className="container-x grid gap-12 pb-24 lg:grid-cols-12 lg:items-start">
        <Reveal className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-3xl">
            <img src={img("rs-about-hero", 1400, 900)} alt="The Rhythm StoryWorks team on set" className="aspect-[3/2] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <img
              src="/brand/logo-mark.png"
              alt=""
              aria-hidden="true"
              className="logo-glow absolute bottom-6 right-6 h-20 w-20 sm:h-28 sm:w-28"
            />
          </div>
        </Reveal>
        <div className="space-y-10 lg:col-span-5 lg:pt-6">
          <Reveal>
            <span className="eyebrow">About our company</span>
            <p className="mt-5 text-lg leading-relaxed text-studio/90">
              We combine creative video production, strategic content roadmaps and targeted distribution under one roof.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ash">
              Content writing, shooting, editing, posting and boosting, brand building, podcasts and production support:
              everything a brand needs for long-term audience engagement and measurable growth.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-5 sm:grid-cols-2">
            <div className="card-surface p-6">
              <h3 className="font-display text-2xl font-bold text-story">Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                Help every business, whatever its size, tell its story with the craft and confidence of a global brand.
              </p>
            </div>
            <div className="card-surface p-6">
              <h3 className="font-display text-2xl font-bold text-story">Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                Become the creative partner Indian businesses trust to turn attention into lasting growth.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <StatsBand />

      {/* Values */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our core strengths"
            title={
              <>
                Why brands work <span className="text-story">with us.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08}>
                <div className="card-surface flex h-full gap-6 p-8">
                  <span className="font-display text-5xl font-extrabold text-story/40">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-3xl font-bold text-studio">{v.title}</h3>
                    <p className="mt-3 leading-relaxed text-ash">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-charcoal/40 py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                Our simple <span className="text-story">4-step process.</span>
              </>
            }
          />
          <ol className="mt-14 space-y-0 divide-y divide-white/5 border-y border-white/5">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.05}>
                <li className="grid gap-4 py-8 md:grid-cols-12 md:items-center">
                  <span className="font-display text-3xl font-extrabold text-story md:col-span-2">{p.step}</span>
                  <h3 className="font-display text-4xl font-bold text-studio md:col-span-4">{p.title}</h3>
                  <p className="leading-relaxed text-ash md:col-span-6">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="The team"
              title={
                <>
                  Storytellers, filmmakers, <span className="text-story">marketers.</span>
                </>
              }
              text="A compact, senior team. The people you meet on day one are the people who shoot, edit and publish your work."
            />
            <Reveal delay={0.1}>
              <Button to="/contact" variant="ghost">
                Work with us
              </Button>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.06}>
                <div className="group overflow-hidden rounded-2xl bg-charcoal">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={img(m.seed, 700, 875)}
                      alt={m.name}
                      loading="lazy"
                      className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <h3 className="font-display text-2xl font-bold text-studio">{m.name}</h3>
                      <p className="mt-1 text-sm text-ash">{m.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Let's write the next chapter of your brand."
        text="Tell us about your business and we will come back with ideas, not a sales pitch."
      />
    </>
  );
}
