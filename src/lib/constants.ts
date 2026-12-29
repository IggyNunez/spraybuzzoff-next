import type {
  NavLink,
  HeroStat,
  ServiceFeatured,
  ServiceSmall,
  ProcessStep,
  Subscription,
  Testimonial,
  FAQ,
  CTAStat,
  ComparisonRow,
} from "@/types";

export const BOOKING_URL =
  "https://portal.gorilladesk.com/spraybuzzoff";

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "Subscriptions", href: "/#subscriptions" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about-us" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/spraybuzzoff", icon: "instagram" },
  { label: "Facebook", href: "https://facebook.com/spraybuzzoff", icon: "facebook" },
] as const;


export const HERO_STATS: HeroStat[] = [
  { label: "Zero Synthetics", sub: "100% Plant-Based Formulas" },
  { label: "Safe for Families", sub: "Kids, Pets & Playgrounds" },
  { label: "FIFRA Exempt", sub: "25(b) Registered Ingredients" },
  { label: "Family First", sub: "Family Owned & Operated" },
];

export const SERVICES_FEATURED: ServiceFeatured[] = [
  {
    label: "Prevention",
    title: "Mosquito Prevention",
    image: "/assets/mosquito-protection.jpg",
    imageAlt: "Plant-based mosquito prevention treatment being applied to backyard foliage in the Inland Empire",
    description:
      "Reclaim your backyard for playtime, without synthetic chemicals on your kids' skin. We create a natural shield around your outdoor living spaces so your kids can run barefoot and bite-free.",
    bullets: [
      "Evenings outside feel relaxed again",
      "Designed for yards where kids and pets play",
      "No harsh sprays or overwhelming smells",
    ],
  },
  {
    label: "Exterior",
    title: "General Pest Prevention",
    image: "/assets/general-pest-prevention.jpg",
    imageAlt: "Buzz Off technician applying natural pest barrier to home exterior in Rancho Cucamonga",
    description:
      'Keep the "uninvited guests" outside where they belong. Our exterior-first approach creates a botanical perimeter that stops pests before they step foot in your kitchen.',
    bullets: [
      "Stops bugs before they come inside",
      "Keeps treatments outside, away from daily life",
      "A gentle, botanical barrier around your home",
    ],
  },
];

export const SERVICES_SMALL: ServiceSmall[] = [
  {
    label: "Interior",
    title: "Interior Treatment",
    image: "/assets/interior-treatment-new.jpg",
    imageAlt: "Eco-friendly interior pest treatment applied along baseboards with plant-based formula",
  },
  {
    label: "Protection",
    title: "Eave & Entry Points",
    image: "/assets/eave-entry-v2.jpg",
    imageAlt: "Natural pest control treatment applied to eaves and entry points to prevent household pests",
  },
  {
    label: "Outdoor",
    title: "Yard Perimeter",
    image: "/assets/yard-perimeter-new.jpg",
    imageAlt: "Buzz Off technician preparing botanical perimeter spray for family-safe yard pest control",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: "01",
    icon: "\u{1F4CB}",
    title: "Book Online",
    desc: "Schedule your service in under 2 minutes. Pick the plan that fits your family.",
  },
  {
    num: "02",
    icon: "\u{1F50D}",
    title: "We Assess",
    desc: "Our team inspects your property to identify pest pressures and entry points.",
  },
  {
    num: "03",
    icon: "\u{1F33F}",
    title: "We Treat",
    desc: "Plant-based formulas are applied to create a natural barrier around your home.",
  },
  {
    num: "04",
    icon: "\u{1F6E1}\uFE0F",
    title: "Stay Protected",
    desc: "Your home stays protected with ongoing prevention. We come back so pests don't.",
  },
];


export type ServiceRegion = {
  region: string;
  cities: string[];
};

export const SERVICE_AREA_REGIONS: ServiceRegion[] = [
  {
    region: "Inland Empire & San Gabriel Valley",
    cities: [
      "Rancho Cucamonga",
      "Upland",
      "Ontario",
      "Chino",
      "Chino Hills",
      "Claremont",
      "Glendora",
      "San Dimas",
      "Fontana",
      "Pomona",
      "La Verne",
      "Arcadia",
      "Monrovia",
      "Azusa",
    ],
  },
  {
    region: "Orange County",
    cities: [
      "Anaheim",
      "Brea",
      "Buena Park",
      "Costa Mesa",
      "Cypress",
      "Dana Point",
      "Fountain Valley",
      "Fullerton",
      "Garden Grove",
      "Huntington Beach",
      "Irvine",
      "La Habra",
      "La Palma",
      "Laguna Beach",
      "Laguna Hills",
      "Laguna Niguel",
      "Laguna Woods",
      "Lake Forest",
      "Los Alamitos",
      "Mission Viejo",
      "Newport Beach",
      "Orange",
      "Placentia",
      "Rancho Santa Margarita",
      "San Clemente",
      "San Juan Capistrano",
      "Santa Ana",
      "Seal Beach",
      "Stanton",
      "Tustin",
      "Villa Park",
      "Westminster",
      "Yorba Linda",
    ],
  },
];

export const SERVICE_AREAS = SERVICE_AREA_REGIONS.flatMap((r) => r.cities);

// Shorter curated list for the scrolling marquee. The full 45-city list makes
// the loop so long a given city only comes back around every couple minutes.
export const MARQUEE_AREAS = [
  "Rancho Cucamonga",
  "Upland",
  "Ontario",
  "Claremont",
  "Glendora",
  "San Dimas",
  "Fontana",
  "Pomona",
  "Anaheim",
  "Irvine",
  "Huntington Beach",
  "Newport Beach",
  "Costa Mesa",
  "Fullerton",
  "Santa Ana",
  "Mission Viejo",
];

/** Client copy sheet, Nov 6 2026. Blanket pricing only: no per-card prices.
 *  Bundle is first and tagged Most Popular (Dorrin, Nov 7: most customers are on it). */
export const SUBSCRIPTION_START_PRICE = "$109";

export const SUBSCRIPTIONS: Subscription[] = [
  {
    num: "01",
    name: "Buzz Natural Bundle",
    plus: false,
    popular: true,
    summary: "Home + Mosquito. Inside, outside and the backyard, handled.",
    note: "No rodent service \u00B7 see Plus",
    features: [
      { text: "Home general pest + Mosquito" },
      { text: "Monthly visits + billing" },
    ],
  },
  {
    num: "02",
    name: "Buzz Natural Home",
    plus: false,
    summary: "Interior + exterior general pest care. Consistent protection, on repeat.",
    note: "No rodent service \u00B7 see Plus",
    features: [
      { text: "Interior + exterior general pest" },
      { text: "Monthly or every-2-months visits" },
      { text: "Billing matches your visit frequency" },
    ],
  },
  {
    num: "03",
    name: "Buzz Natural Home Plus",
    plus: true,
    summary: "Everything in Home, PLUS rodent station maintenance + monitoring.",
    features: [
      { text: "Rodent station maintenance + monitoring", bold: true },
      { text: "Interior + exterior general pest" },
      { text: "Monthly or every-2-months visits" },
      { text: "Inspection required; initial rodent setup quoted" },
    ],
  },
  {
    num: "04",
    name: "Buzz Natural Mosquito",
    plus: false,
    summary: "Take your backyard back. Ongoing mosquito protection for more time outside.",
    features: [
      { text: "12 scheduled visits a year" },
      { text: "Monthly visits + billing" },
      { text: "No initial fee" },
    ],
  },
  {
    num: "05",
    name: "Buzz Natural Bundle Plus",
    plus: true,
    summary: "Home Plus + Mosquito, PLUS rodent station maintenance + monitoring.",
    features: [
      { text: "Rodent station maintenance included", bold: true },
      { text: "Home Plus general pest + Mosquito" },
      { text: "Monthly visits + billing" },
    ],
  },
];


export const TESTIMONIALS: Testimonial[] = [
  {
    text: "I was very impressed with the products they use. They are very natural products that are safe for my two girls. Hayley came out to do the mosquito hedge treatment and she did an amazing job!",
    name: "Julie S.",
    location: "La Puente, CA \u00B7 Yelp",
    avatar: "",
  },
  {
    text: "We've been dealing with ants and spiders for a while now, and these ladies came in and got the job done efficiently and professionally. They are pet-safe products which was very important to me since I have two dogs.",
    name: "Terranzo M.",
    location: "City of Industry, CA \u00B7 Yelp",
    avatar: "",
  },
  {
    text: "I love that they use natural and pet-friendly treatments. They are a local family-owned business and their customer service is great! Highly recommend!",
    name: "Ashlyn C.",
    location: "Rancho Cucamonga, CA \u00B7 Yelp",
    avatar: "",
  },
  {
    text: "They use a natural pet-safe spray and it smells amazing! The bugs are gone and I feel so much better knowing the products used around my home are safe.",
    name: "Katherine B.",
    location: "CA \u00B7 Yelp",
    avatar: "",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "How much is a subscription?",
    answer:
      "Subscriptions start at $109/month. Your exact price depends on the subscription you pick (Home, Home Plus, Mosquito or a Bundle) and how often we visit. Call the team at 909.898.8955 and we'll match you to the right one.",
  },
  {
    question: "What's actually in your treatments?",
    answer:
      "Active ingredients include cedarwood oil, cinnamon oil, thyme oil, rosemary oil, clove oil, citronella oil, lemongrass oil, cornmint oil, and geraniol. Every product used is FIFRA 25(b) exempt. No synthetic pyrethroids, no organophosphates, no harsh chemicals.",
  },
  {
    question: "Are your treatments safe for kids and pets?",
    answer:
      "Yes. Keep kids and pets off treated areas until dry - typically 30 to 45 minutes. That's it.",
  },
  {
    question: "Why do your treatments smell the way they do?",
    answer:
      "The scent is the botanical oils working - cedarwood, cinnamon, thyme, citronella, lemongrass. The aroma dissipates as the product dries, usually within an hour.",
  },
  {
    question: "How often do you treat?",
    answer:
      "Buzz Natural Mosquito is monthly, with 12 scheduled visits a year. Home and Home Plus are monthly or every two months, your choice. The Bundles are monthly.",
  },
  {
    question: "Do I have to sign a contract?",
    answer:
      "No contracts, ever. Pause or cancel anytime.",
  },
  {
    question: "How is Buzz Off different from traditional pest control?",
    answer:
      "Botanical formulas instead of synthetic pyrethroids - cedarwood, rosemary, thyme, citronella, and other plant oils. Synthetic chemicals for 50 years. We use plant-based. There's a difference.",
  },
  {
    question: "What pests do you treat for?",
    answer:
      "Buzz Natural Mosquito is for mosquitoes. Home and the Bundles cover ants, spiders, roaches, earwigs, fleas, ticks, silverfish, and other common household invaders. The Plus subscriptions add rodent station maintenance and monitoring.",
  },
  {
    question: "Will rain affect my treatment?",
    answer:
      "Treatments are designed to bind after application and hold up to light rain once dry. Significant rainfall immediately after service will be made right - we come back, no questions asked.",
  },
  {
    question: "Do I need to be home during the service?",
    answer:
      "Not for exterior-only services - just access to the yard. Interior treatments require scheduling.",
  },
  {
    question: "How soon will I see results?",
    answer:
      "Significant reduction in activity within the first one to two visits. Populations continue to decline over time on the recurring schedule.",
  },
  {
    question: "Are your products safe for gardens and pollinators?",
    answer:
      "Treatments are applied strategically to harborage areas rather than broadcast across flowering plants. The plant oils do not bioaccumulate. Dedicated gardens and pollinator-friendly plantings can be worked around on request.",
  },
  {
    question: "Are your products safe near water features or pools?",
    answer:
      "No aquatic toxicity restrictions. We recommend removing or covering outdoor pet water bowls during treatment. Pools are treated around appropriately.",
  },
];

export const CTA_STATS: CTAStat[] = [
  { value: "500+", label: "Families Protected" },
  { value: "5.0\u2605", label: "Average Rating" },
  { value: "100%", label: "Plant-Based" },
];

export const STATS_BAR = [
  { icon: "leaf", label: "100% Plant-Based" },
  { icon: "family", label: "Made for Families" },
  { icon: "star", label: "5\u2605 Average" },
];

// Copy sheet, Nov 6 2026: "ZERO synthetic pesticides · Subscriptions from $109".
export const TICKER_ITEMS = [
  "Zero Synthetic Pesticides",
  `Subscriptions from ${SUBSCRIPTION_START_PRICE}`,
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  { feature: "Ingredients", buzzoff: "Plant-based essential oils", traditional: "Synthetic pyrethroids" },
  { feature: "Safe for Kids & Pets", buzzoff: "Yes - FIFRA 25(b) exempt", traditional: "Requires evacuation" },
  { feature: "Environmental Impact", buzzoff: "No bioaccumulation", traditional: "Soil & water contamination" },
  { feature: "Contracts Required", buzzoff: "Never - cancel anytime", traditional: "12-month lock-in typical" },
  { feature: "Scent", buzzoff: "Pleasant botanical aroma", traditional: "Chemical odor" },
  { feature: "Effectiveness", buzzoff: "Proven pest prevention", traditional: "Kills on contact, pests return" },
];
