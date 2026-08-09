import { motion } from "framer-motion";
import { content } from "../../data/content";
import { Eyebrow } from "../ui/Eyebrow";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import cafeteriaImg from "../../assets/images/gallery/service-cafeteria.jpg";
import eventsImg from "../../assets/images/gallery/service-events.jpg";
import healthyImg from "../../assets/images/gallery/service-healthy.jpg";
import giftingImg from "../../assets/images/gallery/service-gifting.jpg";

/**
 * Services
 * ---------
 * The "four pillars" grid. Each card leads with a photo (matched to that
 * specific service) so the section reads as real capability, not a
 * generic icon list — the icon + eyebrow still anchor the category below.
 */

const serviceImages: Record<string, { src: string; alt: string }> = {
  "Cafeteria Management": { src: cafeteriaImg, alt: "A modern managed cafeteria buffet with serving staff" },
  "Live Event Counters": { src: eventsImg, alt: "Uniformed catering staff serving a live event buffet" },
  "Nature's Xpress Bowls": { src: healthyImg, alt: "Fresh healthy grain and salad bowls" },
  "Corporate Gifting": { src: giftingImg, alt: "Curated corporate gift boxes with nuts and dried fruit" },
};

export function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden py-24 sm:py-28 scroll-mt-24 bg-gradient-to-b from-cream-50 to-cream-dark/60 border-y border-charcoal/10"
    >
      <div aria-hidden="true" className="glow-blob absolute -left-40 top-10 h-96 w-96 rounded-full bg-olive/10" />
      <div aria-hidden="true" className="glow-blob absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-olive/10" />
      <div aria-hidden="true" className="absolute inset-0 bg-scatter opacity-[0.04]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <Eyebrow>{content.services.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-charcoal">
            {content.services.heading}
          </h2>
          <p className="mt-4 text-lg text-charcoal-soft leading-relaxed">
            {content.services.subheading}
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {content.services.items.map((service, i) => {
            const image = serviceImages[service.title];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
              >
                <Card className="h-full flex flex-col" image={image?.src} imageAlt={image?.alt}>
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-olive to-olive-dark flex items-center justify-center mb-5 shadow-[0_4px_14px_-4px_rgba(78,90,42,0.5)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon name={service.icon} size={20} className="text-cream-50" />
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-olive-dark">
                    {service.eyebrow}
                  </span>
                  <h3 className="font-display text-xl mt-2 text-charcoal">{service.title}</h3>
                  <p className="mt-3 text-sm text-charcoal-soft leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
