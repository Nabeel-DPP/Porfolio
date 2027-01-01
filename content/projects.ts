import type { Project } from "@/content/types";

export const projects: Project[] = [
  {
    slug: "brightsign-digital-signage",
    name: "BrightSign Digital Signage Platform",
    summary:
      "A custom digital signage platform connecting content management, backend services, and BrightSign device playback.",
    context:
      "The platform joins an admin CMS, backend APIs, a React application, and a custom BrightSign runtime so players can receive content and continue scheduled playback from local media, including through network outages.",
    company: "Pixalbotics",
    companyNote:
      "Pixalbotics is the employer. The end client's public brand name was not provided and is not shown.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "June 2024 – Present",
    datesNote:
      "These dates are the Pixalbotics role. A separate start and end for this platform were not provided.",
    responsibilities: [
      "Designed and developed the platform across the admin CMS, backend APIs, React application, and device runtime.",
      "Built a custom BrightScript autorun that initializes BrightSign players, launches the React application, and manages native video zones from SD card media.",
      "Implemented offline-first playback, device pairing, manifest synchronization, local caching, and schedule continuity.",
      "Implemented deployment and OTA workflows, including startup packages, release management, remote player logs, and Cloudflare R2 storage.",
      "Built monitoring for connectivity, playback, storage, and content synchronization, and worked through production troubleshooting and end-to-end integration.",
    ],
    features: [
      "Admin CMS and backend APIs for content management.",
      "React application launched on the player by the autorun runtime.",
      "Custom BrightScript autorun.brs runtime.",
      "Support for BrightSign XT2145, XC4055, and HD226 players.",
      "Native video zones using media stored on the SD card.",
      "Offline-first playback and local media caching.",
      "Device pairing and playback manifest synchronization.",
      "Schedule continuity during network outages.",
      "36-day content rotation and program-phase scheduling.",
      "Device deployment, startup packages, release management, and OTA updates.",
      "Remote player logs and Cloudflare R2 storage.",
      "Monitoring for device connectivity, playback status, storage, and content synchronization.",
    ],
    stack: [
      "React",
      "BrightScript",
      "autorun.brs",
      "BrightSign XT2145",
      "BrightSign XC4055",
      "BrightSign HD226",
      "Cloudflare R2",
    ],
    deliveryPath: {
      note: "This follows the parts described for the platform. It is not a verified production infrastructure diagram.",
      steps: [
        "CMS and APIs prepare content and schedules.",
        "Devices pair and sync a playback manifest.",
        "Media is cached on the player SD card.",
        "Autorun launches the React app and native video zones.",
        "Playback continues offline according to the schedule.",
        "OTA packages and remote logs support deployment and troubleshooting.",
      ],
    },
    outcomes: [
      "An end-to-end BrightSign delivery path covering CMS, APIs, React playback, BrightScript autorun, offline media, scheduling, OTA updates, and device monitoring.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/brightsign",
    imageOrder: [
      "hero.webp",
      "devices.webp",
      "schedule.webp",
      "offline-playback.webp",
      "pairing-ota.webp",
    ],
    captions: {
      "hero.webp": {
        alt: "BrightSign digital signage platform overview with CMS and player screen",
        caption: "Platform overview",
      },
      "devices.webp": {
        alt: "Signage CMS devices list with player connection and storage",
        caption: "Device monitoring",
      },
      "schedule.webp": {
        alt: "36-day rotation schedule with program phases",
        caption: "Scheduling and program phases",
      },
      "offline-playback.webp": {
        alt: "Offline playback path from CMS sync to SD card cache",
        caption: "Offline playback from SD card",
      },
      "pairing-ota.webp": {
        alt: "Player pairing code and over-the-air release rollout",
        caption: "Pairing and remote updates",
      },
    },
    displayScreenshots: true,
    layout: "feature",
    homeLabel: "Digital signage",
    framed: true,
  },
  {
    slug: "fruits-vegetables-delivery",
    name: "Fruits and Vegetables Delivery Website",
    summary:
      "Fresh-produce ordering platform with product browsing, home delivery flows, and responsive shopping.",
    context:
      "A grocery-style storefront for ordering fresh produce for home delivery. The LinkedIn listing describes browsing, ordering, and responsive shopping. Broader marketing copy about farm sourcing was not treated as a verified personal delivery claim.",
    company: "Pixalbotics",
    companyNote:
      "Listed during the Pixalbotics part-time role. A separate client brand was not confirmed for display.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "January 2026 – March 2026",
    datesNote: null,
    responsibilities: [
      "Built the produce ordering experience listed on LinkedIn: browsing, cart and checkout-oriented flows, and responsive shopping UI.",
      "Worked with the listed stack across React, TypeScript, Express.js, MongoDB, and Socket.io.",
      "Individual ticket-level ownership beyond the LinkedIn summary was not separately documented.",
    ],
    features: [
      "Product browsing for fresh produce and related grocery categories.",
      "Cart and checkout flow with payment-method selection.",
      "Order history in the account area.",
      "Responsive shopping layout for desktop browsing.",
      "Real-time capability via Socket.io as listed in the stack.",
    ],
    stack: ["React", "TypeScript", "Express.js", "MongoDB", "Socket.io", "Systems design"],
    deliveryPath: null,
    outcomes: [
      "A responsive produce-ordering storefront covering browsing, checkout payment selection, and order history screens shown in the gallery.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/fruits-vegetables",
    imageOrder: ["hero.webp", "product-listing.webp", "ordering.webp", "orders.webp"],
    captions: {
      "hero.webp": {
        alt: "Grocery Mart homepage with fresh produce hero",
        caption: "Storefront homepage",
      },
      "product-listing.webp": {
        alt: "Grocery product listing grid with filters",
        caption: "Product listing and category browsing",
      },
      "ordering.webp": {
        alt: "Checkout payment method selection",
        caption: "Checkout payment step",
      },
      "orders.webp": {
        alt: "Account order history table",
        caption: "Order history in the account area",
      },
    },
    displayScreenshots: true,
    layout: "feature",
    homeLabel: "E-commerce",
    framed: false,
  },
  {
    slug: "saas-hrms",
    name: "SaaS HRMS Platform",
    summary:
      "Backend-focused work on a SaaS HRMS, with modular NestJS APIs, a React and Material UI contribution, and deployment across Render, Netlify, and Vercel.",
    context:
      "Trans Global Services was building a SaaS HRMS platform. My documented work focused on the backend — NestJS and PostgreSQL — along with frontend contributions, API integrations, monorepo structure, and deployment. Individual HR modules were not specified in the source material, so they are not listed here.",
    company: "Trans Global Services",
    companyNote: null,
    role: "Full Stack Developer",
    dates: "June 2025 – March 2026",
    datesNote: null,
    responsibilities: [
      "Led the backend work for the SaaS HRMS using NestJS and PostgreSQL.",
      "Designed a modular API architecture and carried end-to-end API integrations.",
      "Contributed to the React and Material UI frontend.",
      "Collaborated through Git-based workflows.",
      "Set up Next.js monorepo structure and reusable internal package libraries.",
      "Handled deployments on Render, Netlify, and Vercel.",
    ],
    features: [
      "Modular NestJS API system backed by PostgreSQL.",
      "API integrations across the platform.",
      "React and Material UI interface contributions.",
      "Next.js monorepo setup.",
      "Reusable internal package libraries.",
      "Deployments on Render, Netlify, and Vercel.",
    ],
    stack: [
      "NestJS",
      "PostgreSQL",
      "React",
      "Material UI",
      "Next.js",
      "Git",
      "Render",
      "Netlify",
      "Vercel",
    ],
    deliveryPath: null,
    outcomes: [
      "A modular NestJS and PostgreSQL API layer for the SaaS HRMS, with integrations handled through Git-based collaboration.",
      "React and Material UI contributions, a Next.js monorepo, reusable internal packages, and deployments on Render, Netlify, and Vercel.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/hrms",
    imageOrder: ["hero.webp", "dashboard.webp", "details.webp", "auth.webp"],
    captions: {
      "hero.webp": {
        alt: "Pixalbotics HRMS dashboard overview",
        caption: "Platform overview",
      },
      "dashboard.webp": {
        alt: "HRMS dashboard with attendance, leave, and live presence",
        caption: "Dashboard",
      },
      "details.webp": {
        alt: "HRMS attendance studio, goals, and daily presence metrics",
        caption: "Attendance and presence",
      },
      "auth.webp": {
        alt: "HRMS sign-in and create account screens",
        caption: "Sign-in and account setup",
      },
    },
    displayScreenshots: true,
    layout: "split",
    homeLabel: "SaaS platform",
    framed: false,
  },
  {
    slug: "crypto-trading-dashboard",
    name: "Modern Crypto Trading Dashboard",
    summary:
      "Responsive trading dashboard UI presenting market data, charts, analytics, and portfolio information.",
    context:
      "LinkedIn lists this as a modern crypto trading dashboard UI. The screenshots show wallet management, balances, charts, and transaction history. This case study treats the work as UI design and presentation. Working trade execution, exchange integrations, and live market data connections are not claimed.",
    company: "Pixalbotics",
    companyNote:
      "Listed during the Pixalbotics part-time role. A separate client brand was not confirmed for display.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "September 2025 – December 2025",
    datesNote: null,
    responsibilities: [
      "Designed and built the responsive dashboard UI shown in the gallery: wallets, balances, charts, and transaction tables.",
      "Used the listed stack centered on Next.js, TypeScript, Tailwind CSS, Laravel/PHP, PostgreSQL, Redis, and Socket.io.",
      "Did not document live exchange wiring or executable trade flows, so those are omitted.",
    ],
    features: [
      "Dark-theme wallet dashboard with centralized wallet views.",
      "Balance presentation with deposit, withdrawal, and transfer actions in the UI.",
      "Chart and volume presentation for market-style analytics.",
      "Transaction history table with status filters.",
      "Responsive layout for desktop dashboard browsing.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Redis",
      "Socket.io",
    ],
    deliveryPath: null,
    outcomes: [
      "A polished trading-dashboard UI covering wallets, charts, and transaction history. Live trading backends are outside the documented scope.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/crypto-dashboard",
    imageOrder: ["hero.webp", "dashboard.webp"],
    captions: {
      "hero.webp": {
        alt: "Crypto wallets management dashboard",
        caption: "Wallets management UI",
      },
      "dashboard.webp": {
        alt: "Ethereum wallet dashboard with chart and transactions",
        caption: "Wallet overview, chart, and transaction history",
      },
    },
    displayScreenshots: true,
    layout: "split",
    homeLabel: "Dashboard UI",
    framed: false,
  },
  {
    slug: "real-estate-ai-chatbot",
    name: "Real Estate Website with AI Chatbot",
    summary:
      "Property marketplace with an AI sales assistant, filtered search, inquiries, and lead-oriented chat.",
    context:
      "A Florida property marketplace with filtered search, inquiry forms, and an AI sales assistant in the interface. The LinkedIn listing also mentions semantic recommendations and lead management. The vector database vendor was not specified, so it is listed generically.",
    company: "Pixalbotics",
    companyNote:
      "Listed during the Pixalbotics part-time role. A separate client brand was not confirmed for display.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "April 2025 – July 2025",
    datesNote: null,
    responsibilities: [
      "Built the property marketplace experience shown in the screenshots, including listing browse, inquiry submission, and the AI sales assistant panel.",
      "Worked with the listed technologies spanning React, TypeScript, Python, NestJS, PostgreSQL, Socket.io, Docker, machine learning, and testing.",
      "Semantic recommendation internals and the exact vector database product were not documented beyond the listing.",
    ],
    features: [
      "Property listing grid with search and filter controls.",
      "Inquiry modal for lead capture against a listing.",
      "AI sales assistant chat panel with property suggestions in the UI.",
      "Live chat capability via Socket.io as listed.",
      "Docker-based delivery listed in the stack.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "NestJS",
      "PostgreSQL",
      "Vector database",
      "Socket.io",
      "Docker",
      "Machine learning",
      "Jest",
    ],
    deliveryPath: null,
    outcomes: [
      "A property marketplace UI with filtered listings, inquiry capture, and an AI assistant panel as shown in the gallery.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/real-estate-ai",
    imageOrder: ["hero.webp", "property-listing.webp", "chatbot.webp", "inquiry.webp"],
    captions: {
      "hero.webp": {
        alt: "AI-powered real estate solutions cover with chat assistant",
        caption: "AI sales assistant positioning cover",
      },
      "property-listing.webp": {
        alt: "Florida Luxurious property listing grid",
        caption: "Featured listings grid",
      },
      "chatbot.webp": {
        alt: "AI sales assistant chat panel on the marketplace",
        caption: "AI sales assistant panel",
      },
      "inquiry.webp": {
        alt: "Property inquiry modal form",
        caption: "Listing inquiry form",
      },
    },
    displayScreenshots: true,
    layout: "band",
    homeLabel: "Marketplace",
    framed: false,
  },
  {
    slug: "stock-management",
    name: "Stock Management System",
    summary:
      "A stock management system for Raazee Therapeutics, led across database design, APIs, and the interface.",
    context:
      "Raazee Therapeutics needed a stock management system tailored to its operations. I led development across the database, the API, and the UI, and delivered the application with the MERN stack. Narrower modules, such as scanning or forecasting, were not documented and are not claimed here.",
    company: "Raazee Therapeutics",
    companyNote: null,
    role: "Full Stack MERN Developer",
    dates: "September 2024 – May 2025",
    datesNote: null,
    responsibilities: [
      "Led development of the stock management system.",
      "Designed the database, developed the APIs, and implemented the interface.",
      "Built the application with the MERN stack so it could be maintained in production.",
      "Collaborated with cross-functional teammates to deliver the system.",
    ],
    features: [
      "Stock management application for Raazee Therapeutics' operations.",
      "Database design for the system.",
      "API layer for stock operations.",
      "User interface for day-to-day use.",
      "MERN stack implementation: MongoDB, Express.js, React, and Node.js.",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    deliveryPath: null,
    outcomes: [
      "A production-oriented stock management system covering database design, APIs, and the interface, delivered with the MERN stack.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/stock-management",
    imageOrder: ["hero.webp", "inventory.webp", "movements.webp", "architecture.webp"],
    captions: {
      "hero.webp": {
        alt: "Stock management overview with levels and reorder list",
        caption: "Product overview",
      },
      "inventory.webp": {
        alt: "Stock management products and inventory levels",
        caption: "Inventory screen",
      },
      "movements.webp": {
        alt: "Stock in and stock out movement log",
        caption: "Stock movements",
      },
      "architecture.webp": {
        alt: "Stock management MERN flow from database to interface",
        caption: "Database, API, and interface",
      },
    },
    displayScreenshots: true,
    layout: "band",
    homeLabel: "Operations software",
    framed: false,
  },
  {
    slug: "restaurant-website",
    name: "Restaurant Website",
    summary:
      "Restaurant discovery and ordering-oriented web experience with digital menus, account flows, and responsive design.",
    context:
      "LinkedIn and the Pixalbotics service copy describe a restaurant website with digital menus, ordering, reservations, payments, and SEO. The screenshots confirm a recipe and menu catalog plus account creation. Reservation and payment integration screens were not supplied, so those remain listed capabilities rather than verified personal screenshots.",
    company: "Pixalbotics",
    companyNote:
      "Service marketing copy names Pixalbotics. Treat unconfirmed delivery details as listed capabilities, not proven personal outcomes.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "February 2025 – March 2025",
    datesNote: null,
    responsibilities: [
      "Implemented the Restaurant Insights experience shown in the gallery: menu and recipe catalog browsing, filters, and account creation.",
      "Used the listed stack of React, Express.js, MongoDB, Material UI, and Docker.",
      "Online ordering, table booking, and payment integration appear in the listing; dedicated screens for those were not provided here.",
    ],
    features: [
      "Digital menu and recipe catalog with sorting and cuisine tags.",
      "Favorites and cart navigation in the interface.",
      "Account creation and login entry points.",
      "Responsive layout for desktop browsing.",
      "Listed capabilities also include online ordering, table reservations, order management, payment integration, and SEO structure.",
    ],
    stack: ["React", "Express.js", "MongoDB", "Material UI", "Docker"],
    deliveryPath: null,
    outcomes: [
      "A restaurant-facing web UI with a browsable menu catalog and account signup, matching the supplied screenshots.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/restaurant",
    imageOrder: ["hero.webp", "menu.webp", "booking.webp"],
    captions: {
      "hero.webp": {
        alt: "Restaurant Insights homepage hero and dining discovery",
        caption: "Homepage hero and discovery",
      },
      "menu.webp": {
        alt: "Restaurant Insights recipe catalog with filters",
        caption: "Filtered recipe and menu catalog",
      },
      "booking.webp": {
        alt: "Restaurant Insights create account screen",
        caption: "Account creation screen",
      },
    },
    displayScreenshots: true,
    layout: "feature",
    homeLabel: "Hospitality",
    framed: false,
  },
  {
    slug: "travel-booking",
    name: "Travel Booking Website",
    summary:
      "Travel package browsing and booking flows with search, checkout, and admin package management screens.",
    context:
      "Pixalbotics travel booking marketing copy describes flights, hotels, packages, payments, and dashboards. The supplied screenshots show a package marketplace homepage, booking checkout, and an admin Add Package form. Flight and hotel supplier integrations were not verified from the screenshots alone.",
    company: "Pixalbotics",
    companyNote:
      "Footer and marketing copy reference Pixalbotics. Unverified integrations from the service listing are labeled as listed capabilities.",
    role: "Full Stack Developer — Part-time / Remote",
    dates: "November 2024 – January 2025",
    datesNote: null,
    responsibilities: [
      "Built the TravelBook package experience shown in the gallery: homepage discovery, package detail, and booking checkout.",
      "Used the listed stack of React, Node.js, Express.js, MongoDB, Material UI, and systems design.",
      "Flight or hotel supplier integrations and automated notifications remain listed capabilities without dedicated evidence in the supplied screens.",
    ],
    features: [
      "Destination and package discovery with search and offer filters.",
      "Package cards with pricing, ratings, and duration.",
      "Package detail page with itinerary summary and Book Now panel.",
      "Booking checkout with traveler details and price summary.",
      "Listed capabilities also include flight and hotel booking, tour itineraries, payments, booking dashboards, and notifications.",
    ],
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Material UI", "Systems design"],
    deliveryPath: null,
    outcomes: [
      "A travel package site covering discovery, package detail, and booking checkout as shown in the gallery.",
    ],
    liveUrl: null,
    repositoryUrl: null,
    screenshotDir: "images/projects/travel-booking",
    imageOrder: ["hero.webp", "search-results.webp", "booking.webp", "admin-package.webp"],
    captions: {
      "hero.webp": {
        alt: "TravelBook homepage hero and search",
        caption: "Homepage discovery and search",
      },
      "search-results.webp": {
        alt: "TravelBook package cards and offers",
        caption: "Package results and offers",
      },
      "booking.webp": {
        alt: "TravelBook booking checkout page",
        caption: "Booking checkout",
      },
      "admin-package.webp": {
        alt: "TravelBook Hunza Valley package detail and booking widget",
        caption: "Package detail and Book Now panel",
      },
    },
    displayScreenshots: true,
    layout: "split",
    homeLabel: "Travel",
    framed: false,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? null;
}

export function getAdjacentProject(slug: string, direction: 1 | -1) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return null;
  const nextIndex = (index + direction + projects.length) % projects.length;
  return projects[nextIndex] ?? null;
}
