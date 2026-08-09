import { content } from "../../data/content";

/**
 * Clients
 * --------
 * Simple trust strip, animated as a continuous marquee. Names are
 * text-based placeholders — swap for real client wordmarks/logos once
 * permission + assets are confirmed. The list is duplicated so the
 * marquee loop reads as seamless.
 */

export function Clients() {
  const logos = [...content.clients.logos, ...content.clients.logos];

  return (
    <section className="border-y border-charcoal/10 bg-cream-50/60 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
        <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-charcoal-soft/60 mb-7">
          {content.clients.heading}
        </p>
      </div>
      <div className="relative [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max items-center gap-16 pb-10">
          {logos.map((logo, i) => (
            <span
              key={`${logo.name}-${i}`}
              className="font-display text-xl text-charcoal/40 italic whitespace-nowrap transition-colors hover:text-olive-dark"
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
