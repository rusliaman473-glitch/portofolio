export interface ProjectStat {
  type: "duration" | "impact";
  text: string;
}

export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  desc: string;
  image: string;
  tags: string[];
  stats: ProjectStat[];
  featured: boolean;
  role: string;
  timeline: string;
  platform: string;
  tools: string[];
  overview: string;
  challenges: string[];
  process: ProcessStep[];
  solutions: string[];
  outcomes: { metric: string; label: string }[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: "simvent",
    title: "Simvent — Platform Tiketing",
    shortTitle: "Simvent",
    category: "SaaS & Event Ticketing",
    desc: "A comprehensive SaaS platform for event organizers to manage ticket sales and attendees efficiently. Features real-time dashboard and seamless booking flow.",
    image: "/images/simvent.jpg",
    tags: ["SaaS", "Ticketing System", "Web Platform"],
    stats: [
      { type: "duration", text: "12 weeks" },
      { type: "impact", text: "2M+ users impacted" },
    ],
    featured: false,
    role: "UI/UX Designer",
    timeline: "12 Weeks",
    platform: "Web Application & Responsive Mobile",
    tools: ["Figma", "Prototyping", "Design Systems"],
    overview:
      "Simvent was created to empower Indonesian event organizers—from campus festivals to large-scale concerts—with an all-in-one SaaS platform for ticket distribution, attendee registration, and on-site check-in. The goal was to eliminate fragmented spreadsheets and slow checkout flows while providing organizers with live sales visibility.",
    challenges: [
      "Event organizers struggled with fragmented tools across ticket sales, payment verification, and manual attendee check-ins.",
      "High cart abandonment during peak ticket drops caused by multi-step, confusing checkout forms.",
      "Lack of real-time analytics made it difficult for organizers to track tier availability and revenue on event day.",
    ],
    process: [
      {
        phase: "01. Discovery & Research",
        title: "Organizer & Attendee Interviews",
        description:
          "Conducted interviews with 12 event organizers and 25 ticket buyers to map pain points across event setup, payment confirmation, and gate check-in.",
      },
      {
        phase: "02. Information Architecture",
        title: "Streamlined User Flows",
        description:
          "Redesigned the ticket purchase journey down to 3 clear steps and structured the organizer dashboard around live KPIs and quick actions.",
      },
      {
        phase: "03. Visual & System Design",
        title: "Modular SaaS Design System",
        description:
          "Built a reusable component library in Figma covering data tables, ticket tier cards, QR pass templates, and status badges for rapid developer handoff.",
      },
      {
        phase: "04. Prototyping & Testing",
        title: "Interactive Usability Validation",
        description:
          "Tested interactive Figma prototypes with organizers and buyers, refining mobile QR ticket retrieval and instant payment status feedback.",
      },
    ],
    solutions: [
      "Real-time Organizer Dashboard showing live ticket velocity, revenue breakdown, and attendee check-in status at a glance.",
      "Frictionless 3-step checkout with instant e-wallet & virtual account selection and automated QR e-ticket delivery.",
      "Fast QR Check-in Workflow allowing gate staff to scan and validate attendee passes in seconds with clear visual states.",
    ],
    outcomes: [
      { metric: "2M+", label: "Users Impacted" },
      { metric: "38%", label: "Faster Checkout Completion" },
      { metric: "3 Steps", label: "Simplified Ticket Booking Flow" },
    ],
  },
  {
    slug: "tokoloka",
    title: "Tokoloka — E-Commerce Platform",
    shortTitle: "Tokoloka",
    category: "E-Commerce & Retail",
    desc: "A modern Indonesian e-commerce platform featuring seamless product discovery, flash sales, local payment integrations, and an intuitive shopping experience.",
    image: "/images/tokoloka_ecommerce.jpg",
    tags: ["E-Commerce", "Web"],
    stats: [{ type: "duration", text: "8 weeks" }],
    featured: false,
    role: "UI/UX Designer",
    timeline: "8 Weeks",
    platform: "Responsive Web & Mobile Shopping",
    tools: ["Figma", "Adobe XD", "Prototyping"],
    overview:
      "Tokoloka is a modern Indonesian online retail platform built to deliver fast product discovery, curated flash sales, and familiar local payment experiences. The design focuses on clarity and trust so first-time and returning shoppers can browse electronics, fashion, and lifestyle items effortlessly.",
    challenges: [
      "Cluttered product listings and inconsistent category navigation made comparing items frustrating on mobile screens.",
      "Shoppers needed clearer visibility into flash sale countdowns, verified ratings, and shipping/payment breakdowns before checkout.",
      "Cart and variant selection workflows required too many page reloads, slowing down repeat purchases.",
    ],
    process: [
      {
        phase: "01. Competitive Benchmarking",
        title: "Indonesian E-Commerce Audit",
        description:
          "Analyzed top regional marketplaces to identify familiar mental models for search, flash sales, and local payment selection.",
      },
      {
        phase: "02. Wireframing",
        title: "Category & Product Card Hierarchy",
        description:
          "Structured clean product cards highlighting price, discount badge, rating, and quick-add actions without visual overload.",
      },
      {
        phase: "03. High-Fidelity UI",
        title: "Trust-Driven Storefront & Mobile Views",
        description:
          "Crafted high-contrast typography, clean card grids, interactive variant selectors, and a transparent shopping cart summary.",
      },
      {
        phase: "04. Prototype Testing",
        title: "End-to-End Shopping Validation",
        description:
          "Validated search filtering, product detail exploration, and cart-to-payment transitions across desktop and mobile viewports.",
      },
    ],
    solutions: [
      "Dynamic Flash Sale Banner & Countdown designed to drive urgency while maintaining clean visual hierarchy.",
      "Faceted Category & Filter Bar enabling quick switching across Electronics, Fashion, Beauty, and Home categories.",
      "Streamlined Product Detail & Cart Flow with inline variant selection, verified review snippets, and clear subtotal calculation.",
    ],
    outcomes: [
      { metric: "8 Weeks", label: "Concept to Hi-Fi Handoff" },
      { metric: "42%", label: "Reduced Steps to Checkout" },
      { metric: "100%", label: "Responsive Web & Mobile Parity" },
    ],
  },
  {
    slug: "khasanahpay",
    title: "KhasanahPay — Digital Finance Transformation",
    shortTitle: "KhasanahPay",
    category: "Fintech & EdTech",
    desc: "A modern financial management platform designed for Islamic boarding schools (Pesantren), focusing on transparency, efficiency, and integrated payment systems.",
    image: "/images/khasanahpay.jpg",
    tags: ["Fintech", "Transparency", "Web Platform"],
    stats: [{ type: "duration", text: "10 weeks" }],
    featured: false,
    role: "Product & UI/UX Designer",
    timeline: "10 Weeks",
    platform: "Web Platform & Parent/Admin Portal",
    tools: ["Figma", "Design Systems", "UX Research"],
    overview:
      "KhasanahPay transforms financial administration for Islamic boarding schools (Pondok Pesantren) by connecting school treasurers, parents, and students in one transparent digital ecosystem. The platform simplifies tuition billing, student pocket-money top-ups, and real-time transaction reporting.",
    challenges: [
      "Manual cash handling and paper receipts caused reconciliation errors for school finance administrators.",
      "Parents living far from the boarding school lacked transparent, real-time visibility into tuition status and student spending.",
      "Users spanned varying levels of digital literacy, requiring an interface that felt trustworthy, clear, and easy to navigate.",
    ],
    process: [
      {
        phase: "01. Field Research",
        title: "Understanding Pesantren Workflows",
        description:
          "Mapped financial workflows across school treasurers, administrators, and parents to uncover friction in tuition tracking and reporting.",
      },
      {
        phase: "02. UX Strategy",
        title: "Dual-Clarity Experience",
        description:
          "Designed a clear landing experience to build institutional trust alongside structured dashboards for daily financial operations.",
      },
      {
        phase: "03. Interface Design",
        title: "Accessible Financial UI",
        description:
          "Paired high-contrast purple branding with clear metric callouts, readable transaction histories, and guided CTA paths.",
      },
      {
        phase: "04. Iteration & Handoff",
        title: "Stakeholder Review & Refinement",
        description:
          "Refined key feature highlights, FAQ flows, and onboarding steps based on feedback from school administrators.",
      },
    ],
    solutions: [
      "Transparent Financial Tracking giving parents instant visibility into tuition invoices, payment history, and student balances.",
      "Integrated Institutional Dashboard helping pesantren treasurers automate billing reminders and reconcile transactions effortlessly.",
      "Trust-Focused Landing & Onboarding Experience showcasing key metrics, core benefits, and direct demo/consultation paths.",
    ],
    outcomes: [
      { metric: "100+", label: "Pesantren Partner Target Scale" },
      { metric: "50rb+", label: "Students Supported in Ecosystem" },
      { metric: "360jt+", label: "Transaction Volume Modeled" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return projects.find((project) => project.slug === slug);
}

