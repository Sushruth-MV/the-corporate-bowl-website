import { motion } from "framer-motion";
import { content } from "../../data/content";
import { Eyebrow } from "../ui/Eyebrow";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import giftBoxImg from "../../assets/images/gallery/gifting-hero.jpg";

/**
 * Gifting
 * --------
 * Premium corporate gifting section. Laid out as a two-column band
 * (heading + CTA on the left, item list on the right) to visually
 * distinguish it from the Services grid above.
 */

export function Gifting() {
  return (
    <section id="gifting" className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24">
      <div aria-hidden="true" className="glow-blob absolute right-0 top-1/4 h-80 w-80 rounded-full bg-clay/15" />
      <div aria-hidden="true" className="absolute inset-0 bg-scatter opacity-[0.04]" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Eyebrow>{content.gifting.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-charcoal">
            {content.gifting.heading}
          </h2>
          <p className="mt-4 text-lg text-charcoal-soft leading-relaxed">
            {content.gifting.subheading}
          </p>
          <Button href="#contact" variant="text" withArrow className="mt-7">
            {content.gifting.cta}
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative mt-8 h-64 sm:h-56 rounded-3xl overflow-hidden shadow-[0_16px_40px_-14px_rgba(33,30,23,0.35)]"
          >
            <img
              src={giftBoxImg}
              alt="A premium curated corporate gift box"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -left-10 -top-14 h-48 w-48 rounded-full border-2 border-dotted border-cream-50/30"
            />
          </motion.div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          {content.gifting.items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group flex gap-5 p-6 rounded-2xl border border-charcoal/10 bg-cream-50 shadow-[0_4px_16px_-10px_rgba(33,30,23,0.15)] transition-all duration-300 hover:border-olive/40 hover:-translate-y-0.5"
            >
              <div className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-olive to-olive-dark flex items-center justify-center shadow-[0_4px_14px_-4px_rgba(78,90,42,0.5)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon name={item.icon} size={20} className="text-cream-50" />
              </div>
              <div>
                <h3 className="font-display text-lg text-charcoal">{item.title}</h3>
                <p className="mt-1.5 text-sm text-charcoal-soft leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
