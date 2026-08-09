import type { ReactNode } from "react";

/**
 * Card
 * -----
 * Generic content card used for services, gifting items, and hygiene
 * standards. Kept deliberately plain (cream surface, hairline border,
 * soft radius) so the icon + copy inside can carry the personality.
 *
 * Optional `image` renders a photo banner above the padded content,
 * edge-to-edge within the card's rounded corners — used once real
 * photography exists for a given item instead of an icon-only card.
 */

interface CardProps {
  children: ReactNode;
  className?: string;
  image?: string;
  imageAlt?: string;
}

export function Card({ children, className = "", image, imageAlt = "" }: CardProps) {
  return (
    <div
      className={`group relative overflow-hidden bg-cream-50 border border-charcoal/10 rounded-2xl transition-all duration-300 hover:border-olive/40 hover:-translate-y-1 hover:shadow-[0_12px_32px_-10px_rgba(33,30,23,0.2)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 z-10 bg-gradient-to-r from-olive to-olive-dark scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
      />
      {image && (
        <div className="relative h-36 overflow-hidden">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-transparent" />
        </div>
      )}
      <div className={image ? "p-7 pt-5" : "p-7"}>{children}</div>
    </div>
  );
}
