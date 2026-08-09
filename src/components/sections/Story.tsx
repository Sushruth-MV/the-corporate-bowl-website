import { motion } from "framer-motion";
import { content } from "../../data/content";
import { Eyebrow } from "../ui/Eyebrow";
import { Icon } from "../ui/Icon";
import logo from "../../assets/images/logo.jpeg";
import teamImg from "../../assets/images/gallery/story-team.jpg";

/**
 * Story
 * ------
 * "Our Story" / About section. Pairs the narrative copy with a row of
 * quick-scan credential badges.
 */

export function Story() {
  return (
    <section id="about" className="py-24 sm:py-28 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <Eyebrow>{content.story.eyebrow}</Eyebrow>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight text-charcoal">
            {content.story.heading}
          </h2>

          {/* Team photo panel — the people behind the food programme */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ rotate: -1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative mt-8 h-64 sm:h-56 rounded-3xl overflow-hidden shadow-[0_16px_40px_-14px_rgba(33,30,23,0.35)]"
          >
            <img
              src={teamImg}
              alt="The Corporate Bowl catering team"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "center 20%" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -bottom-14 h-48 w-48 rounded-full border-2 border-dotted border-cream-50/25"
            />
            <img
              src={logo}
              alt=""
              aria-hidden="true"
              className="absolute right-4 bottom-4 h-14 w-14 rounded-full object-cover ring-4 ring-cream-50/30 shadow-lg"
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="text-lg text-charcoal-soft leading-relaxed">{content.story.body}</p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-5">
            {content.story.badges.map((badge) => (
              <div key={badge.label} className="group flex flex-col items-start gap-2">
                <div className="h-10 w-10 rounded-full bg-olive/10 flex items-center justify-center transition-all duration-300 group-hover:bg-olive group-hover:scale-110">
                  <Icon name={badge.icon} size={18} className="text-olive-dark transition-colors duration-300 group-hover:text-cream-50" />
                </div>
                <span className="text-sm font-medium text-charcoal-soft">{badge.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
