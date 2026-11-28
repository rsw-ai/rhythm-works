import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { img, type PortfolioItem } from "@/data/site";

const ratioClass = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
};

const dims = {
  portrait: [800, 1000],
  landscape: [1200, 750],
  square: [900, 900],
} as const;

export default function PortfolioCard({ item, span = "" }: { item: PortfolioItem; span?: string }) {
  const [w, h] = dims[item.ratio];
  const isVideo = item.category === "Reels" || item.category === "Video";
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4 }}
      data-cursor={isVideo ? "Play" : "View"}
      className={`group relative overflow-hidden rounded-2xl bg-charcoal ${span}`}
    >
      <div className={`relative ${ratioClass[item.ratio]} w-full overflow-hidden`}>
        <img
          src={img(item.seed, w, h)}
          alt={`${item.title} for ${item.client}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
        {isVideo && (
          <div className="absolute inset-0 grid place-items-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-studio/15 text-white ring-1 ring-white/30 backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:bg-story group-hover:ring-story">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </span>
          </div>
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          <span className="rounded-full bg-ink/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-studio backdrop-blur-md">
            {item.category}
          </span>
        </div>
        {item.metric && (
          <span className="absolute right-4 top-4 rounded-full bg-story px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
            {item.metric}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-studio/60">{item.client}</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-studio">{item.title}</h3>
        </div>
      </div>
    </motion.article>
  );
}
