import type { StaticImageData } from "next/image";

import bellaterra from "@/assets/projects/bellaterra.jpg";
import jimmys from "@/assets/projects/jimmys.jpg";
import krediauto from "@/assets/projects/krediauto.jpg";
import mazatlanPulse from "@/assets/projects/mazatlan-pulse.jpg";
import pinkpop from "@/assets/projects/pinkpop.jpg";

export const profile = {
  name: "Diego Celaya",
  role: "Full-Stack Developer",
  location: "Mazatlán, México",
  email: "diegocelaia@outlook.com",
  phoneDisplay: "+52 669 326 3663",
  whatsapp: "https://wa.me/526693263663",
  github: "https://github.com/Diegoweh",
  githubHandle: "Diegoweh",
  linkedin: "https://www.linkedin.com/in/diego-celaya-678947293/",
  linkedinHandle: "in/diego-celaya",
} as const;

export const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
] as const;

export const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "PostgreSQL",
  "Python",
  "Tailwind CSS",
  "Supabase",
  "Shopify",
  "Framer Motion",
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  tags: string[];
  live: string;
  liveLabel: string;
  repo?: string;
  image: StaticImageData;
  /** Brand color of the project, used for the hover glow. */
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "krediauto",
    name: "Kredi Auto",
    category: "Full-stack · Dealership platform",
    summary:
      "Pre-owned car dealership site plus the back office that runs it: a filterable public inventory, sell-your-car and contact flows, and a role-based admin panel for sales, billing, credit applications and per-unit finances.",
    highlights: [
      "Role-based admin on Supabase Auth: admin, sales, billing, credit",
      "Per-unit finances, commission rules and weekly/monthly Excel reports",
      "Private document storage with signed uploads and access checks",
    ],
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Zod", "ExcelJS"],
    live: "https://www.krediauto.com/",
    liveLabel: "krediauto.com",
    image: krediauto,
    accent: "#258cba",
  },
  {
    slug: "mazatlan-pulse",
    name: "Mazatlán Pulse",
    category: "Full-stack · City guide",
    summary:
      "English-language guide to Mazatlán for visitors and expats: curated bus routes on a map, hand-picked tours, and an AI-assisted event feed where nothing publishes without human review.",
    highlights: [
      "Postgres on Supabase with row-level security",
      "Scrape → extract → review pipeline using the Anthropic API",
      "Next.js Cache Components with tag-based revalidation",
    ],
    tags: ["Next.js", "Supabase", "PostgreSQL", "Anthropic API", "MapLibre", "Zod"],
    live: "https://www.mazatlanpulse.com.mx/",
    liveLabel: "mazatlanpulse.com.mx",
    repo: "https://github.com/Diegoweh/mazatlan-pulse",
    image: mazatlanPulse,
    accent: "#e9735f",
  },
  {
    slug: "bellaterra",
    name: "Bellaterra",
    category: "E-commerce · Shopify",
    summary:
      "Shopify store for a .925 silver jewelry brand inspired by the Sea of Cortez, with collections for necklaces, rings, earrings and bracelets and nationwide shipping.",
    highlights: [
      "Shopify storefront and catalog",
      "Bundle discounts and free-shipping messaging",
      "Mobile-first shopping experience",
    ],
    tags: ["Shopify", "E-commerce"],
    live: "https://bellaterrashop.com.mx/",
    liveLabel: "bellaterrashop.com.mx",
    image: bellaterra,
    accent: "#6fb6c9",
  },
  {
    slug: "jimmys",
    name: "Jimmys",
    category: "Restaurant · Online menu",
    summary:
      "Website for a Detroit-style pizza restaurant in Mazatlán. A video-led landing page, a full browsable menu with a cart, and ordering handed straight to WhatsApp.",
    highlights: [
      "Menu with cart and WhatsApp order hand-off",
      "Video hero and WebGL details",
      "Component tests with Jest and Testing Library",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://jimmysmzt.com/",
    liveLabel: "jimmysmzt.com",
    repo: "https://github.com/Diegoweh/Jmmys",
    image: jimmys,
    accent: "#ff5a2c",
  },
  // {
  //   slug: "pinkpop",
  //   name: "PinkPop",
  //   category: "Retail · Beauty storefront",
  //   summary:
  //     "Storefront for a premium cosmetics retailer in México. An editorial, typography-led design that puts a curated collection first, with quiet motion throughout.",
  //   highlights: [
  //     "Editorial layout built around the catalog",
  //     "Scroll and hover motion with Framer Motion",
  //     "Lean build: Next.js, React and Tailwind only",
  //   ],
  //   tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  //   live: "https://www.pinkpop.com.mx/",
  //   liveLabel: "pinkpop.com.mx",
  //   repo: "https://github.com/Diegoweh/pink-pop",
  //   image: pinkpop,
  //   accent: "#e08fb4",
  // },
  
];

export const aboutText =
  "I'm Diego, a full-stack developer based in Mazatlán, México. I build web products end to end — interface, API, database and deployment — and I care about the parts people actually feel: speed, clarity and detail. My recent work includes a car dealership platform with a role-based back office for sales, billing, credit and finances, restaurant and retail sites that take real orders, and a city guide backed by Postgres with an AI-assisted content pipeline.";

export const capabilities = [
  {
    title: "Frontend engineering",
    body: "Responsive, accessible interfaces in React and Next.js, with the motion and polish that make a product feel finished.",
  },
  {
    title: "Backend & data",
    body: "PostgreSQL schemas, row-level security, auth and roles, server actions and APIs, admin dashboards and reporting — plus Python for scripts and automation.",
  },
  {
    title: "E-commerce & launch",
    body: "Shopify storefronts, WhatsApp ordering flows, SEO and Vercel deployments, shipped and running in production.",
  },
];

export const stack = [
  {
    title: "Frontend",
    items: [
      { name: "React", note: "Server & client components" },
      { name: "Next.js", note: "App Router, Cache Components" },
      { name: "TypeScript", note: "Strict, end to end" },
      { name: "Tailwind CSS", note: "Design systems, v4" },
      { name: "Framer Motion", note: "Interaction & scroll" },
    ],
  },
  {
    title: "Backend & data",
    items: [
      { name: "PostgreSQL", note: "Schemas, RLS, functions" },
      { name: "Supabase", note: "Database & migrations" },
      { name: "Python", note: "Scripts & automation" },
      { name: "Node.js", note: "APIs & tooling" },
      { name: "Zod", note: "Validation & typed data" },
    ],
  },
  {
    title: "Platform & tools",
    items: [
      { name: "Vercel", note: "Deploys & cron jobs" },
      { name: "Shopify", note: "Storefronts" },
      { name: "Anthropic API", note: "Structured extraction" },
      { name: "Jest", note: "Testing Library" },
      { name: "Git & GitHub", note: "Version control" },
    ],
  },
];
