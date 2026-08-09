import { useState } from "react";
import logoRevealVideo from "../../assets/videos/logo-reveal.mp4";

/**
 * LogoReveal
 * -----------
 * Full-screen logo reveal video, shown once per page load directly
 * beneath the sticky navbar. Plays through a single time (no loop) —
 * once it ends, the section collapses with a smooth height/fade/scale
 * transition, letting the rest of the page rise up to the top. A fresh
 * browser refresh remounts this component and plays it again; there's
 * no other in-page navigation on this single-page site, so that's the
 * only time it needs to replay.
 *
 * The video is imported from src/assets (not public/) so Vite fingerprints
 * it into the build's asset graph, and `preload="auto"` tells the browser
 * to start fetching it immediately rather than waiting — the previous
 * public/ + no-preload setup was the reason mobile felt slow to start.
 *
 * The source footage is exactly 16:9 (2560x1440). On mobile we size the
 * container to that same ratio (`56.25vw` = 9/16 of the viewport width)
 * instead of forcing it toward full viewport height — that mismatch was
 * what caused the large empty bars above/below the video on phones.
 * With container and footage ratios matching exactly, `object-cover`
 * needs no crop at all. Desktop keeps the taller full-bleed treatment.
 *
 * The source footage renders on a neutral studio-gray background, which
 * reads as an off-brand seam against the site's warm cream/olive palette.
 * We can't re-render the video, so the mismatch is corrected in CSS: a
 * warming filter shifts the gray toward the site's cream tone, and a
 * matching color wash (olive vignette + cream floor) ties the frame into
 * the page instead of hard-cutting into it.
 */

export function LogoReveal() {
  const [ended, setEnded] = useState(false);
  const [removed, setRemoved] = useState(false);

  function handleEnded() {
    setEnded(true);
    window.setTimeout(() => setRemoved(true), 1000);
  }

  if (removed) return null;

  return (
    <section
      className={`relative w-full overflow-hidden bg-cream-dark transition-all duration-1000 ease-in-out ${
        ended ? "h-0 opacity-0 scale-95" : "h-[56.25vw] sm:h-[calc(100vh-5rem)] opacity-100 scale-100"
      }`}
    >
      <video
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={handleEnded}
        className="absolute inset-0 h-full w-full object-cover [filter:saturate(1.25)_sepia(0.16)_hue-rotate(-8deg)_brightness(1.03)_contrast(1.02)]"
      >
        <source src={logoRevealVideo} type="video/mp4" />
      </video>

      {/* Color wash — pulls the video's neutral gray toward the site's
          warm palette so it reads as one continuous surface. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-olive-dark/15 via-transparent to-cream-dark/25 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_45%,var(--color-cream-dark)_115%)] opacity-70"
      />

      {/* Fade into the page's cream background below */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cream to-transparent"
      />
    </section>
  );
}
