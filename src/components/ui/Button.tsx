import type { ReactNode, ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { MdArrowOutward } from "react-icons/md";

/**
 * Button
 * -------
 * The single CTA treatment used everywhere on the site — one visual
 * language instead of every section inventing its own button styling.
 *
 * variant "primary"   -> solid fill, the main conversion action
 * variant "secondary" -> outlined, a lower-emphasis action next to primary
 * variant "text"      -> no fill/border, inline link with an arrow
 *
 * tone "light" (default) -> for use on cream/light backgrounds
 * tone "dark"            -> for use on the dark olive navbar/menu, where
 *                           a solid olive button would have no contrast
 *
 * `withArrow` adds the standard outward-arrow affordance (nudges on
 * hover) — used on primary/text actions that lead somewhere.
 */

type Variant = "primary" | "secondary" | "text";
type Tone = "light" | "dark";
type Size = "md" | "sm";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  size?: Size;
  icon?: ReactNode;
  withArrow?: boolean;
  className?: string;
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

const pillStyles: Record<Variant, Record<Tone, string>> = {
  primary: {
    light:
      "bg-gradient-to-br from-olive to-olive-dark text-cream-50 shadow-[0_8px_24px_-8px_rgba(78,90,42,0.55)] hover:shadow-[0_10px_28px_-6px_rgba(78,90,42,0.65)] hover:-translate-y-0.5",
    dark: "bg-cream-50 text-olive-dark shadow-[0_4px_14px_-4px_rgba(0,0,0,0.35)] hover:bg-cream hover:-translate-y-0.5",
  },
  secondary: {
    light: "bg-transparent text-charcoal border border-charcoal/25 hover:border-charcoal hover:bg-cream-50",
    dark: "bg-transparent text-cream-50 border border-cream-50/30 hover:border-cream-50 hover:bg-cream-50/10",
  },
  text: {
    light: "text-olive-dark hover:text-olive-dark/70",
    dark: "text-cream-50 hover:text-cream-50/70",
  },
};

const pillSizes: Record<Size, string> = {
  md: "px-7 py-3.5 text-sm",
  sm: "px-5 py-2.5 text-sm",
};

const shapeStyles: Record<Variant, string> = {
  primary: "rounded-full font-semibold",
  secondary: "rounded-full font-semibold",
  text: "text-sm font-semibold",
};

export function Button({
  children,
  variant = "primary",
  tone = "light",
  size = "md",
  icon,
  withArrow = false,
  className = "",
  href,
  ...rest
}: ButtonProps) {
  const sizeClasses = variant === "text" ? "" : pillSizes[size];
  const classes = `group inline-flex items-center justify-center gap-2 transition-all duration-300 ${shapeStyles[variant]} ${sizeClasses} ${pillStyles[variant][tone]} ${className}`;

  const content = (
    <>
      {icon}
      {children}
      {withArrow && (
        <MdArrowOutward
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
