import type { Project, ProjectImage } from "@/types";

/*
 * To add a project:
 *   1. Put its images in public/images/projects/<slug>/ (cover.webp, 1880 × 1000).
 *   2. Add an entry below. The order here is the order on the site.
 * Use type "app" for mobile apps. Leave links empty ([]) to show no button.
 */

const cover = (slug: string, alt: string): ProjectImage => ({
  src: `/images/projects/${slug}/cover.webp`,
  alt,
  width: 1880,
  height: 1000,
});

const appScreen = (name: string, alt: string): ProjectImage => ({
  src: `/images/projects/graho-app/${name}.webp`,
  alt,
  width: 768,
  height: 1376,
});

export const projects: Project[] = [
  {
    slug: "miorish",
    title: "Miorish",
    type: "website",
    category: "Online store",
    summary: "An online store for a handcrafted candle brand.",
    cover: cover("miorish", "Miorish home page with its search bar, collections menu and candle photography"),
    goal: "Miorish makes handcrafted candles. The brand needed its own store, where shoppers can browse by collection and order directly.",
    solution:
      "The store puts search and collections first, so a visitor looking for a festive gift and one looking for home décor both have a short path to the right candle. Large product photography carries the mood of the brand.",
    highlights: [
      "Product search with category filtering",
      "Collections for festive, corporate gifting, home décor and hospitality",
      "Wishlist, cart and order history",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Node.js", "MySQL", "AWS"],
    links: [{ label: "Visit miorish.com", href: "https://www.miorish.com" }],
    featured: true,
  },
  {
    slug: "graho",
    title: "Graho",
    type: "website",
    category: "Consultation platform",
    summary: "An astrology platform that connects people with astrologers by chat or call.",
    cover: cover("graho", "Graho home page with buttons to chat with an astrologer and get a free kundli"),
    goal: "Graho is an astrology startup. It needed one place where people can get a personal reading and astrologers can sign up to offer them.",
    solution:
      "The home page leads with the two things visitors come for: talking to an astrologer and getting a free kundli. Astrologers have their own registration path, and a store sits alongside the consultations.",
    highlights: [
      "Chat and call consultations",
      "Free kundli and horoscopes",
      "Separate registration for astrologers",
      "Payments with Razorpay",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "Node.js", "MySQL", "Redis", "Razorpay", "AWS"],
    links: [{ label: "Visit graho.in", href: "https://www.graho.in" }],
    featured: true,
  },
  {
    slug: "graho-app",
    title: "Graho for Android",
    type: "app",
    category: "Android app",
    summary: "The Graho astrology platform as an Android app, live on Google Play.",
    cover: cover("graho-app", "Three screens of the Graho app: the home screen, the list of astrologers and the daily horoscope"),
    gallery: [
      appScreen("matching", "Kundli matching report with a compatibility score"),
      appScreen("reports", "Personal wealth report"),
      appScreen("store", "Graho store with gemstones and bracelets"),
      appScreen("articles", "Astrology article"),
    ],
    goal: "Graho's customers ask questions at any time of day. The app gives them a quick way to reach an astrologer, and a reason to come back between consultations.",
    solution:
      "The home screen puts the main services and available astrologers one tap away. Free tools such as the kundli and daily horoscope sit beside paid consultations, reports and the store.",
    highlights: [
      "Chat or call with verified astrologers",
      "AI astrologers that answer at any hour",
      "Free kundli, kundli matching and daily horoscope",
      "Personal reports and a store for remedies",
    ],
    stack: ["Kotlin", "Android"],
    links: [
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.graho",
      },
    ],
    featured: true,
  },
  {
    slug: "gausej",
    title: "Gausej",
    type: "website",
    category: "Video community",
    summary: "A video-first community where entrepreneurs share their journeys.",
    cover: cover("gausej", "Gausej home page with the headline Dare to Dream on a dark background"),
    goal: "Gausej wanted to give entrepreneurs a place to tell their stories on video and find people on the same path.",
    role: "Frontend development and API integration, working closely with the backend developer.",
    solution:
      "A dark, focused interface keeps attention on the videos. New visitors can start exploring straight away or begin sharing a journey of their own.",
    highlights: [
      "Video exploration from the first screen",
      "Community points for creators",
      "Responsive interface connected to the platform's API",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "Redis", "Cloudinary"],
    links: [],
    featured: true,
  },
  {
    slug: "icche",
    title: "Icche",
    type: "website",
    category: "Non-profit",
    summary: "The website of a student society that teaches underprivileged children.",
    cover: cover("icche", "Icche home page with volunteers and children at a society event"),
    goal: "Icche is a non-profit society at IIEST Shibpur that runs evening school programs. It needed an official website to show its work and its volunteers.",
    role: "Design and development, from the Figma mockups to the finished website.",
    solution:
      "Photographs of real events lead the site, because they explain the society better than any description. Gallery, events and donation drives each have their own page.",
    highlights: [
      "Designed in Figma before any code was written",
      "Pages for the gallery, events and donation drives",
      "Introduces the volunteers behind the society",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "Redis", "Cloudinary"],
    links: [],
  },
  {
    slug: "kalvakhy",
    title: "Kalvakhy",
    type: "website",
    category: "Online store",
    summary: "An online store for a jewellery startup.",
    cover: cover("kalvakhy", "Kalvakhy home page with pendant necklaces in a full-width carousel"),
    goal: "Kalvakhy is a jewellery startup that needed an online home for its products.",
    role: "Frontend development and integration, working closely with the backend developer.",
    solution:
      "A full-width carousel lets the jewellery make the first impression, with product search directly below it for visitors who already know what they want.",
    highlights: ["Full-width product carousel", "Product search on the home page", "Customer accounts"],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "Redis", "Cloudinary"],
    links: [],
  },
  {
    slug: "probateform",
    title: "ProbateForm",
    type: "website",
    category: "Legal tool",
    summary: "A tool that generates probate documents for the Bombay and Delhi High Courts.",
    cover: cover("probateform", "ProbateForm page for choosing between Bombay and Delhi High Court petitions"),
    goal: "Probate petitions follow strict formats that differ by court. ProbateForm set out to make preparing them faster and more accurate.",
    role: "Frontend development and integration.",
    solution:
      "People start by choosing their court, then the type of petition they need. The platform generates the document from there.",
    highlights: [
      "Separate paths for the Bombay and Delhi High Courts",
      "Covers probate, letters of administration and succession certificates",
      "Document generation built in",
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "Cloudinary"],
    links: [],
  },
  {
    slug: "jobhunt",
    title: "JobHunt",
    type: "website",
    category: "Job board",
    summary: "A job board where people find work and employers post openings.",
    cover: cover("jobhunt", "JobHunt home page with a job search bar and the latest openings"),
    goal: "JobHunt brings both sides of hiring together: people looking for work, and employers looking for people.",
    solution:
      "Search comes first. Each listing shows the location, number of openings, job type and pay, so people can decide quickly whether to read on.",
    highlights: [
      "Search by title or domain",
      "Listings with pay, job type and time left to apply",
      "Job posting for employers",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Redis", "Cloudinary"],
    links: [],
  },
];
