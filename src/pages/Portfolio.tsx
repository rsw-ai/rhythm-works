import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "@/components/PageHero";
import PortfolioCard from "@/components/PortfolioCard";
import { Chip } from "@/components/ui";
import { CTA } from "@/components/Sections";
import { portfolio, type PortfolioCategory } from "@/data/site";

const categories: Array<PortfolioCategory | "All"> = ["All", "Reels", "Video", "Photography", "Brand Building", "Campaign"];

export default function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const items = useMemo(() => (active === "All" ? portfolio : portfolio.filter((p) => p.category === active)), [active]);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            Work that <span className="text-story">stops the scroll.</span>
          </>
        }
        text="A selection of reels, films, photography, brand identities and campaigns. Filter by format or browse it all."
      >
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden [&>*]:shrink-0 [&>*]:whitespace-nowrap">
          {categories.map((c) => (
            <Chip key={c} active={active === c} onClick={() => setActive(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </PageHero>

      <section className="container-x pb-24">
        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-8 text-center text-xs uppercase tracking-[0.3em] text-studio/30">
          Showing {items.length} of {portfolio.length} projects
        </p>
      </section>

      <CTA title="Want work like this for your brand?" text="Tell us your industry and goals. We will share relevant examples and a first-90-days plan." />
    </>
  );
}
