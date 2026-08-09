import { MdOutlineCall, MdOutlineMail, MdOutlineLocationOn } from "react-icons/md";
import { FaInstagram, FaLinkedinIn, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import { content } from "../../data/content";
import logo from "../../assets/images/logo.jpeg";

/**
 * Footer
 * -------
 * Sitewide footer: brand summary, quick links, contact details, social
 * icons (rendered only for platforms present in content.social).
 */

const socialIcons = {
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  whatsapp: FaWhatsapp,
} as const;

function socialLabel(platform: string) {
  return platform.charAt(0).toUpperCase() + platform.slice(1);
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-charcoal to-charcoal-soft text-cream-50/80">
      <div aria-hidden="true" className="glow-blob absolute left-1/3 -top-24 h-72 w-72 rounded-full bg-olive/15" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={logo}
              alt={`${content.brand.name} logo`}
              className="h-11 w-11 rounded-full object-cover"
            />
            <span className="font-display text-lg font-semibold text-cream-50">
              {content.brand.name}
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-sm text-cream-50/75">
            {content.footer.tagline}
          </p>

          {content.social.length > 0 && (
            <div className="flex gap-3 mt-5">
              {content.social.map((s) => {
                const SocialIcon = socialIcons[s.platform];
                return (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel(s.platform)} (opens in new tab)`}
                    className="h-9 w-9 rounded-full border border-cream-50/20 flex items-center justify-center hover:border-clay hover:text-clay hover:scale-110 transition-all"
                  >
                    <SocialIcon size={16} />
                  </a>
                );
              })}
            </div>
          )}
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cream-50/65 mb-4">
            Services
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>Cafeteria Management</li>
            <li>Live Event Counters</li>
            <li>Nature's Xpress Bowls</li>
            <li>Corporate Gifting</li>
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-cream-50/65 mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MdOutlineCall size={15} className="mt-0.5 shrink-0" />
              <a href={`tel:${content.contact.phone}`}>{content.contact.phoneDisplay}</a>
            </li>
            <li className="flex items-start gap-2">
              <MdOutlineMail size={15} className="mt-0.5 shrink-0" />
              <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MdOutlineLocationOn size={15} className="mt-0.5 shrink-0" />
              <span>{content.contact.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="stamp-rule border-cream-50/15">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 text-xs text-cream-50/55 flex flex-col sm:flex-row justify-between gap-2">
          <span>
            © {content.footer.year} {content.brand.name}. All rights reserved.
          </span>
          <span>Website by your studio name here</span>
        </div>
      </div>
    </footer>
  );
}
