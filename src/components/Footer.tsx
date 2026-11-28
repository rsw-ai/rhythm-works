import { Link } from "react-router-dom";
import { Instagram, Facebook, Youtube, Mail, Phone, Globe, ArrowUpRight } from "lucide-react";
import { brand, nav, services } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-story/15 blur-[140px] max-lg:hidden" />

      <div className="container-x relative grid gap-12 py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Link to="/" className="inline-flex items-center gap-4">
            <img
              src="/brand/logo-mark.png"
              alt="Rhythm StoryWorks logo"
              className="logo-glow h-16 w-16"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-5xl leading-[0.85] tracking-[0.06em] text-story">RHYTHM</span>
              <span className="text-xs font-semibold uppercase tracking-[0.42em] text-studio/80">StoryWorks</span>
            </span>
          </Link>
          <p className="mt-6 max-w-md font-display text-3xl font-semibold leading-snug text-studio/90">
            {brand.tagline}
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ash">
            We craft compelling digital narratives that elevate brands, from raw concept and shooting to final
            post-production, posting and growth.
          </p>
          <div className="mt-8 flex gap-3">
            {[
              { href: brand.instagram, Icon: Instagram, label: "Instagram" },
              { href: brand.facebook, Icon: Facebook, label: "Facebook" },
              { href: brand.youtube, Icon: Youtube, label: "YouTube" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-studio/70 transition hover:border-story hover:text-story"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Explore</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-studio/80 transition hover:text-story">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`} className="text-sm text-studio/80 transition hover:text-story">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-studio/50">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-studio/80">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-story" />
                <a href={`mailto:${brand.email}`} className="transition hover:text-story">
                  {brand.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-story" />
                <span className="flex flex-col gap-1">
                  {brand.phones.map((p) => (
                    <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="transition hover:text-story">
                      {p}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-story" />
                <a href={brand.website} target="_blank" rel="noreferrer" className="transition hover:text-story">
                  {brand.websiteLabel}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-story" />
                <a href={brand.instagram} target="_blank" rel="noreferrer" className="transition hover:text-story">
                  {brand.instagramHandle}
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-story transition hover:gap-3"
            >
              Book a free consultation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-studio/40 sm:flex-row">
          <p>
            &copy; {year} {brand.name}. All rights reserved.
          </p>
          <p className="text-center uppercase tracking-[0.18em] sm:text-right sm:tracking-[0.3em]">{brand.subline}</p>
        </div>
      </div>
    </footer>
  );
}
