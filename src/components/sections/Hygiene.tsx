import { motion } from "framer-motion";
import { content } from "../../data/content";
import { Icon } from "../ui/Icon";
import platingImg from "../../assets/images/gallery/hygiene-hero.jpg";

/**
 * Hygiene
 * --------
 * Trust/credibility section. Dark charcoal background flips the palette
 * to signal "this is the serious, compliance-driven part of the page."
 */

export function Hygiene() {
  return (
    <section
      id="hygiene"
      className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24 bg-charcoal text-cream-50"
    >
      <img
        src={platingImg}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/95 to-charcoal-soft/95"
      />
      <div aria-hidden="true" className="glow-blob absolute -left-32 -top-20 h-96 w-96 rounded-full bg-olive/20" />
      <div aria-hidden="true" className="glow-blob absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-olive/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-scatter opacity-[0.04] [filter:invert(1)]" />
      <div
        aria-hidden="true"
        className="absolute -right-28 -bottom-28 h-72 w-72 rounded-full border-2 border-dotted border-cream-50/10 hidden lg:block"
      />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-2 w-2 rounded-full bg-clay" aria-hidden="true" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-olive-light">
              {content.hygiene.eyebrow}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight">
            {content.hygiene.heading}
          </h2>
          <p className="mt-4 text-lg text-cream-50/75 leading-relaxed">
            {content.hygiene.subheading}
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.hygiene.standards.map((standard, i) => (
            <motion.div
              key={standard.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              className="group border-t-2 border-dotted border-cream-50/20 pt-6"
            >
              <div className="h-11 w-11 rounded-full bg-olive-light/10 border border-cream-50/10 flex items-center justify-center transition-all duration-300 group-hover:bg-olive-light/20 group-hover:scale-110">
                <Icon name={standard.icon} size={20} className="text-olive-light" />
              </div>
              <h3 className="font-display text-lg mt-4">{standard.title}</h3>
              <p className="mt-2 text-sm text-cream-50/70 leading-relaxed">
                {standard.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
