import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { MdOutlineCall } from "react-icons/md";
import { content } from "../../data/content";
import { Button } from "../ui/Button";
import cafeteriaImg from "../../assets/images/gallery/hero-cafeteria.jpg";

/**
 * Hero
 * -----
 * Sits directly below the LogoReveal video. A real photo of a managed
 * cafeteria now anchors the right side of the section — the headline
 * ("Elevating Office Dining") describes exactly what's in frame. A cream
 * scrim keeps the left text column fully legible and fades out toward
 * the photo, rather than the photo running edge-to-edge under the text.
 */

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32 bg-cream"
    >
      <img
        src={cafeteriaImg}
        alt="A bright, modern managed cafeteria space"
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover opacity-90 sm:opacity-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-cream via-cream/95 to-cream/70 sm:bg-gradient-to-r sm:from-cream sm:from-[38%] sm:via-cream/92 sm:via-[58%] sm:to-cream/15"
      />

      {/* Ambient dotted ring, echoing the logo's badge border */}
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full border-[3px] border-dotted border-cream-50/50 hidden lg:block"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-olive-dark bg-cream-50/90 border border-olive/20 rounded-full px-4 py-1.5 mb-6">
            {content.brand.tagline}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-charcoal">
            {content.hero.headline}
            <br />
            <span className="italic text-olive-dark">{content.hero.headlineAccent}</span>
          </h1>

          <p className="mt-6 text-lg text-charcoal-soft leading-relaxed max-w-xl">
            {content.hero.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="#contact" variant="primary" withArrow>
              {content.hero.ctaPrimary}
            </Button>
            <Button
              href={`tel:${content.contact.phone}`}
              variant="secondary"
              icon={<MdOutlineCall size={16} />}
              className="bg-cream-50/70 backdrop-blur-sm"
            >
              {content.hero.ctaSecondary}
            </Button>
          </div>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-14 grid grid-cols-3 max-w-lg gap-4"
        >
          {content.hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-charcoal/10 bg-cream-50/90 backdrop-blur-sm px-4 py-4 shadow-[0_4px_16px_-6px_rgba(33,30,23,0.12)]"
            >
              <dt className="sr-only">{stat.label}</dt>
              <StatValue value={stat.value} />
              <dd className="mt-1 text-[11px] uppercase tracking-wide text-charcoal-soft/70">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

/** Counts up from 0 to the stat's numeric value once it scrolls into view. */
function StatValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  function start() {
    if (started.current || target === null) return;
    started.current = true;
    const targetValue = target;
    const duration = 1100;
    const startTime = performance.now();
    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(targetValue * eased));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  return (
    <motion.dd
      className="font-display text-2xl sm:text-3xl text-olive-dark"
      onViewportEnter={start}
      viewport={{ once: true }}
    >
      {target === null ? value : display}
      {suffix}
    </motion.dd>
  );
}
