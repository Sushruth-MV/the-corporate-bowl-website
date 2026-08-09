import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { MdMenu, MdClose, MdOutlineCall } from "react-icons/md";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { content } from "../../data/content";
import logo from "../../assets/images/logo.jpeg";
import { Button } from "../ui/Button";

const socialIcons = {
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  whatsapp: FaWhatsapp,
} as const;

function socialLabel(platform: string) {
  return platform.charAt(0).toUpperCase() + platform.slice(1);
}

/**
 * Navbar
 * -------
 * Sticky top navigation in the logo's dark olive-green, so the bar reads
 * as a deliberate brand color rather than a plain white strip. Anchor
 * links scroll to page sections (single-page layout). Shrinks slightly
 * once the page scrolls for a more considered, app-like feel. On mobile,
 * the menu opens as a full-screen takeover rather than a small dropdown.
 *
 * The takeover is rendered via a portal into document.body: the header
 * has backdrop-blur (a backdrop-filter), which — per the CSS spec — makes
 * it a containing block for any position:fixed descendant, so a fixed
 * "full screen" panel nested inside it gets sized to the header's own
 * box instead of the viewport. Portaling out of the header sidesteps
 * that entirely.
 */

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 bg-olive-dark/95 backdrop-blur-md border-b border-cream-50/10">
        <div
          className={`max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img
              src={logo}
              alt={`${content.brand.name} logo`}
              className={`rounded-full object-cover ring-2 ring-cream-50/20 transition-all duration-300 ${
                scrolled ? "h-9 w-9" : "h-12 w-12"
              }`}
            />
            <span className="font-display text-base sm:text-lg font-semibold text-cream-50 whitespace-nowrap">
              {content.brand.name}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {content.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium text-cream-50/75 hover:text-cream-50 transition-colors"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-cream-50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button
              href={`tel:${content.contact.phone}`}
              tone="dark"
              size="sm"
              icon={<MdOutlineCall size={16} aria-hidden="true" />}
            >
              Call Now
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden text-cream-50"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <MdClose size={28} /> : <MdMenu size={28} />}
          </button>
        </div>
      </header>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden fixed inset-0 z-[100] bg-olive-dark flex flex-col"
              aria-label="Mobile"
            >
              <div className="flex items-center justify-between px-5 sm:px-8 h-20 shrink-0">
                <a href="#top" className="flex items-center gap-3" onClick={() => setOpen(false)}>
                  <img
                    src={logo}
                    alt={`${content.brand.name} logo`}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-cream-50/20"
                  />
                </a>
                <button
                  type="button"
                  className="text-cream-50"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <MdClose size={28} />
                </button>
              </div>

              <div className="flex-1 flex flex-col items-center justify-center gap-2 px-6">
                {content.nav.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 + i * 0.06, ease: "easeOut" }}
                    className="font-display text-3xl text-cream-50 py-3"
                  >
                    {link.label}
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.08 + content.nav.length * 0.06, ease: "easeOut" }}
                  className="mt-8"
                >
                  <Button
                    href={`tel:${content.contact.phone}`}
                    onClick={() => setOpen(false)}
                    tone="dark"
                    icon={<MdOutlineCall size={16} aria-hidden="true" />}
                  >
                    Call Now
                  </Button>
                </motion.div>
              </div>

              {content.social.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.3 }}
                  className="flex justify-center gap-4 pb-10 shrink-0"
                >
                  {content.social.map((s) => {
                    const SocialIcon = socialIcons[s.platform];
                    return (
                      <a
                        key={s.platform}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${socialLabel(s.platform)} (opens in new tab)`}
                        className="h-10 w-10 rounded-full border border-cream-50/25 flex items-center justify-center text-cream-50/80 hover:border-cream-50 hover:text-cream-50 transition-colors"
                      >
                        <SocialIcon size={17} />
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </motion.nav>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
