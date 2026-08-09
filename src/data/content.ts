/**
 * content.ts (data)
 * -------------------
 * ALL editable site copy lives here. When the client sends real details
 * (phone, address, stats, service list, gift items, etc.), update this
 * one file — no need to touch any component.
 *
 * NOTE: brand, contact info, address, and stats are real. Still
 * placeholder/pending: social links (client is setting up new Instagram
 * + Facebook accounts and will share URLs), and the client trust strip
 * (hidden — no client names cleared for public display yet).
 */

import type { SiteContent } from "../types/content";

export const content: SiteContent = {
  brand: {
    name: "The Corporate Bowl",
    tagline: "Premium Corporate Catering",
  },

  contact: {
    phone: "+918431423159",
    phoneDisplay: "+91 84314 23159",
    whatsapp: "https://wa.me/918431423159",
    email: "sales@thecorporatebowl.com",
    address: "Serving Corporate Offices Across Bangalore",
  },

  // Client is setting up Instagram/Facebook accounts and will share the
  // URLs once live — leave empty until then (Navbar/Footer already hide
  // the social row entirely when this array is empty, so nothing renders
  // broken links in the meantime).
  social: [],

  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Gifting", href: "#gifting" },
    { label: "Hygiene", href: "#hygiene" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    headline: "Elevating Office Dining.",
    headlineAccent: "Every Single Day.",
    subheadline:
      "From managed cafeterias to live event counters and premium corporate gifting — we bring high-quality, hygienic, and thoughtfully diverse food programmes to your workplace.",
    ctaPrimary: "Partner With Us",
    ctaSecondary: "Call Now",
    stats: [
      { value: "2", label: "Years in Business" },
      { value: "10", label: "Clients Served" },
      { value: "4", label: "Core Services" },
    ],
  },

  clients: {
    heading: "Trusted by Leading Corporates",
    logos: [
      { name: "Client One" }, // TODO: replace with real permitted client names
      { name: "Client Two" },
      { name: "Client Three" },
      { name: "Client Four" },
    ],
  },

  story: {
    eyebrow: "Our Story",
    heading: "We Don't Just Serve Food. We Manage Experiences.",
    body:
      "With a growing track record serving top-tier firms, our mission is to provide seamless, professional, and hygienic food infrastructure that boosts employee morale and simplifies facility management for the businesses we partner with.",
    badges: [
      { icon: "UtensilsCrossed", label: "Diverse Menus" },
      { icon: "Building2", label: "Corporate-Grade Ops" },
      { icon: "ShieldCheck", label: "Hygiene First" },
      { icon: "Sparkles", label: "Daily Fresh Menus" },
    ],
  },

  services: {
    eyebrow: "What We Do",
    heading: "Four Pillars of Our Service Architecture",
    subheading:
      "Comprehensive food service solutions designed for modern corporate environments.",
    items: [
      {
        icon: "CookingPot",
        eyebrow: "Daily Operations",
        title: "Cafeteria Management",
        description:
          "End-to-end managed cafeteria operations with standardised hygiene protocols and nutritionally balanced daily menus.",
      },
      {
        icon: "PartyPopper",
        eyebrow: "Special Events",
        title: "Live Event Counters",
        description:
          "Town halls and festive celebrations — featuring rotating live stations across regional and global cuisines.",
      },
      {
        icon: "Leaf",
        eyebrow: "Healthy Living",
        title: "Nature's Xpress Bowls",
        description:
          "A dedicated fresh-foods section for salads, sprouts, and calorie-conscious meals, alongside the full menu.",
      },
      {
        icon: "Gift",
        eyebrow: "Premium Gifting",
        title: "Corporate Gifting",
        description:
          "A dedicated gifting programme for festive occasions and team milestones — full collection below.",
      },
    ],
  },

  gifting: {
    eyebrow: "Premium Gifting",
    heading: "Celebrate Your Team with Thoughtful Gifts",
    subheading:
      "Custom-curated gift boxes, delivered directly to your employees.",
    items: [
      {
        icon: "Gift",
        title: "Festive Gift Boxes",
        description:
          "Beautifully curated seasonal hampers featuring premium, carefully sourced products.",
      },
      {
        icon: "PartyPopper",
        title: "Anniversary & Milestone Gifts",
        description:
          "Work anniversary, onboarding, and milestone celebration packages for your team.",
      },
      {
        icon: "Truck",
        title: "Direct Delivery",
        description:
          "Bulk ordering with direct delivery to office or employee homes across Bangalore — hassle-free.",
      },
    ],
    cta: "Enquire About Gifting",
  },

  hygiene: {
    eyebrow: "Our Standards",
    heading: "Hygiene & Safety First",
    subheading:
      "Every meal we serve meets high standards of food safety and hygiene.",
    standards: [
      {
        icon: "BadgeCheck",
        title: "Licensed Kitchens",
        description:
          "Our kitchens follow strict food safety and hygiene protocols at every stage.",
      },
      {
        icon: "Thermometer",
        title: "Temperature Control",
        description:
          "Chafing dishes and holding equipment maintain precise food temperatures throughout service.",
      },
      {
        icon: "ChefHat",
        title: "Trained Staff",
        description:
          "Kitchen staff undergo food safety training and regular health checkups.",
      },
      {
        icon: "Sprout",
        title: "Farm Fresh Sourcing",
        description:
          "Ingredients sourced daily from verified local vendors for maximum freshness.",
      },
    ],
  },

  contactSection: {
    eyebrow: "Get in Touch",
    heading: "Let's Build Your Perfect Food Programme",
    subheading:
      "Whether setting up a new cafeteria or planning a corporate event — reach out for a customised quote.",
    responseTime: "We'll get back to you within 24 hours.",
    employeeRanges: [
      { label: "50 – 200 employees", value: "50-200" },
      { label: "200 – 500 employees", value: "200-500" },
      { label: "500 – 1,000 employees", value: "500-1000" },
      { label: "1,000+ employees", value: "1000+" },
    ],
    serviceOptions: [
      { label: "Daily Cafeteria Management", value: "cafeteria" },
      { label: "Live Event Counter", value: "events" },
      { label: "Nature's Xpress Bowls", value: "healthy-bowls" },
      { label: "Corporate Gifting", value: "gifting" },
      { label: "Multiple Services", value: "multiple" },
    ],
  },

  footer: {
    tagline:
      "Elevating corporate dining with hygienic, professionally managed food services across Bangalore.",
    year: 2026,
  },
};
