import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSchema, Project, Service, SiteContent } from "./types";
import { hashPassword } from "./auth";

const BUNDLED_DB_FILE = path.join(process.cwd(), "data", "ggd-db.json");
const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "ggd-data")
  : path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "ggd-db.json");

export const DEFAULT_SITE_CONTENT: SiteContent = {
  companyName: "GGD GROUP",
  legalName: "GGD GROUP PTY LTD",
  tagline: "Built Brick by Brick. Crafted to Last.",
  heroEyebrow: "PARK RIDGE, QUEENSLAND · BRICKLAYING & MASONRY",
  heroHeadlineLine1: "Every Great Structure",
  heroHeadlineLine2: "Begins with a",
  heroHeadlineAccent: "Brick.",
  heroIntro:
    "Professional bricklaying and masonry solutions, delivering quality craftsmanship for residential and commercial projects across Park Ridge, Logan and Greater Brisbane.",
  heroImage: "/images/ggd-residence-dusk.jpg",
  aboutHeading: "More Than Brickwork. It's Craftsmanship.",
  aboutLead:
    "At GGD GROUP, we believe quality brickwork is the foundation of lasting architecture.",
  aboutBody:
    "Our focus is on precision, attention to detail and professional craftsmanship, creating masonry that enhances the character and durability of every project. Operating from Park Ridge, Queensland, we work exclusively in bricklaying, blockwork, brick masonry and associated finishing services for homeowners, builders and commercial projects.",
  mission:
    "To deliver precise, durable and architecturally refined bricklaying and masonry services with clear communication, honest scope planning and genuine pride in every course laid.",
  vision:
    "To be recognised across South East Queensland as a dedicated bricklaying and masonry partner known for clean workmanship, sharp alignment and lasting finish quality.",
  safetyCommitment:
    "Practical, safety-conscious site habits guide every project we undertake—respecting active building sites, scaffolding standards, material staging and Queensland Work Health & Safety expectations.",
  qualityCommitment:
    "From first string line to final acid wash, every course is checked for plumb, level, consistent mortar joints, cavity cleanliness and crisp architectural junctions.",
  aboutImage: "/images/ggd-bricklayer-craft.jpg",
  address: "20 Mexicanus Dr",
  suburbStatePostcode: "Park Ridge QLD 4125",
  country: "Australia",
  phoneDisplay: "",
  phoneHref: "",
  whatsappNumber: "",
  email: "",
  businessHours: "Mon – Fri: By Appointment · Enquiry Online Anytime",
  mapEmbedUrl:
    "https://www.google.com/maps?q=20+Mexicanus+Dr,+Park+Ridge+QLD+4125,+Australia&output=embed",
  googleMapsUrl: "https://maps.app.goo.gl/quAjANc5wnw5mPnM8",
  abnNote: "GGD GROUP PTY LTD · Park Ridge QLD 4125, Australia",
};

export const DEFAULT_SERVICES: Service[] = [
  {
    id: "srv-residential-bricklaying",
    slug: "residential-bricklaying",
    title: "Residential Bricklaying",
    shortDescription:
      "Brickwork for residential properties, new homes, extensions and residential masonry requirements.",
    description:
      "Dedicated bricklaying for new Australian homes, single and double-storey residences, rear additions and domestic masonry walls—laid straight, clean and true to plan.",
    deliverables: [
      "New home face brick & external masonry",
      "Single & double-storey residential bricklaying",
      "Window & door opening sills, reveals & lintels",
      "Coordination with residential builders & supervisors",
    ],
    applications: ["New builds", "Custom residences", "Home extensions", "Renovation infill"],
    icon: "Home",
    imageUrl: "/images/ggd-residence-dusk.jpg",
    order: 1,
    active: true,
  },
  {
    id: "srv-commercial-bricklaying",
    slug: "commercial-bricklaying",
    title: "Commercial Bricklaying",
    shortDescription:
      "Professional brickwork for commercial buildings, developments and business properties.",
    description:
      "Structured masonry crews delivering external brick facades, internal partitions, and blockwork packages for commercial developments, retail premises and business properties.",
    deliverables: [
      "Commercial brick facade installation",
      "Multi-unit & townhouse masonry packages",
      "Builder & head-contractor subcontracting",
      "Clean joint finishing & coordinated site access",
    ],
    applications: ["Commercial frontages", "Business properties", "Multi-dwelling sites"],
    icon: "Building2",
    imageUrl: "/images/ggd-commercial-brick.jpg",
    order: 2,
    active: true,
  },
  {
    id: "srv-brick-veneer",
    slug: "brick-veneer-construction",
    title: "Brick Veneer Construction",
    shortDescription:
      "External brick veneer installation for suitable residential and commercial structures.",
    description:
      "Precision brick veneer masonry installed with consistent cavity clearance, wall ties, damp-proof coursing, flashings and clean weep-hole detailing.",
    deliverables: [
      "Cavity & tie installation to plan specification",
      "Damp-proof course & flashing detailing",
      "Crisp weep holes & expansion joints",
      "Evenly tooled mortar joints across full elevations",
    ],
    applications: ["Timber & steel-framed homes", "External upgrades", "Commercial envelopes"],
    icon: "Layers",
    imageUrl: "/images/ggd-wall-rising.jpg",
    order: 3,
    active: true,
  },
  {
    id: "srv-blocklaying",
    slug: "blocklaying",
    title: "Blocklaying",
    shortDescription:
      "Concrete blockwork and masonry block installation for approved construction applications.",
    description:
      "Accurate laying of concrete masonry units (CMU) for structural walls, garages, basement enclosures, boundary structures and commercial cores in line with approved drawings.",
    deliverables: [
      "Hollow & solid concrete masonry blockwork",
      "Reinforcement preparation for core-filled walls",
      "Straight control joints & bond beams",
      "Clean face-block or render-ready finishes",
    ],
    applications: ["Garages & workshops", "Boundary walls", "Structural cores", "Commercial bases"],
    icon: "Blocks",
    imageUrl: "/images/ggd-blockwork.jpg",
    order: 4,
    active: true,
  },
  {
    id: "srv-architectural-brickwork",
    slug: "architectural-brickwork",
    title: "Architectural Brickwork",
    shortDescription:
      "Decorative brick patterns, architectural facades and custom masonry finishes.",
    description:
      "Bespoke masonry crafted to elevate contemporary architecture—incorporating hit-and-miss screens, recessed shadow panels, stack bonds, vertical soldier courses and crisp geometric detailing.",
    deliverables: [
      "Custom bond patterns (stack, Flemish, stretcher)",
      "Hit-and-miss decorative breeze brickwork",
      "Recessed panels, reveals & sculptural facades",
      "Matched coloured mortar & sharp arris finishing",
    ],
    applications: ["Architectural homes", "Feature facades", "Courtyard screens"],
    icon: "Compass",
    imageUrl: "/images/ggd-commercial-brick.jpg",
    order: 5,
    active: true,
  },
  {
    id: "srv-boundary-walls",
    slug: "brick-boundary-walls",
    title: "Brick Boundary Walls",
    shortDescription:
      "Brick boundary walls, front walls, garden walls and property enclosure brickwork.",
    description:
      "Straight, durable brick and block boundary walls designed to frame your frontage, complement your residence and stand up to Australian weather conditions.",
    deliverables: [
      "Front fences, low walls & infill panels",
      "Integrated letterbox & lighting cavities",
      "Brick piers with crisp capping courses",
      "Expansion joints & clean finished returns",
    ],
    applications: ["Front boundary walls", "Side enclosures", "Garden & courtyard walls"],
    icon: "Fence",
    imageUrl: "/images/ggd-boundary-wall.jpg",
    order: 6,
    active: true,
  },
  {
    id: "srv-retaining-walls",
    slug: "brick-retaining-walls",
    title: "Brick Retaining Walls",
    shortDescription:
      "Masonry retaining wall construction where appropriate engineering, licensing and approvals are in place.",
    description:
      "Brick and block retaining wall masonry built strictly in accordance with engineered drawings, required approvals and appropriate trade licensing.",
    deliverables: [
      "Block & brick retaining wall masonry",
      "Alignment with engineered footing & steel details",
      "Provision for agricultural drainage & weep holes",
      "Stepped returns & capped top finishes",
    ],
    applications: ["Sloped residential lots", "Terraced garden beds", "Boundary level changes"],
    note: "Subject to appropriate engineering, approvals & licensing for wall height and site conditions.",
    icon: "Landmark",
    imageUrl: "/images/ggd-blockwork.jpg",
    order: 7,
    active: true,
  },
  {
    id: "srv-repairs-restoration",
    slug: "brick-repairs-and-restoration",
    title: "Brick Repairs and Restoration",
    shortDescription:
      "Repairing damaged brickwork, replacing deteriorated bricks and restoring masonry finishes.",
    description:
      "Careful removal and replacement of cracked, spalled or impact-damaged bricks with thoughtful brick and mortar colour matching to preserve the integrity and appearance of existing walls.",
    deliverables: [
      "Individual brick extraction & replacement",
      "Crack stitching & localised wall rebuilding",
      "Impact & storm-damage masonry remediation",
      "Careful blending with existing bond patterns",
    ],
    applications: ["Damaged facades", "Deteriorated piers", "Heritage-style brick walls"],
    icon: "Hammer",
    imageUrl: "/images/ggd-bricklayer-craft.jpg",
    order: 8,
    active: true,
  },
  {
    id: "srv-repointing",
    slug: "brick-repointing",
    title: "Brick Repointing",
    shortDescription:
      "Renewal of deteriorated mortar joints to improve the appearance and condition of existing brickwork.",
    description:
      "Raking out weathered, recessed or crumbling mortar and carefully repointing joints with appropriately matched mortar mixes to restore clean lines and help protect against moisture ingress.",
    deliverables: [
      "Controlled raking out of failed mortar joints",
      "Joint cleaning & preparation prior to pointing",
      "Colour-matched mortar application & tooling",
      "Clean finishing across affected elevations",
    ],
    applications: ["Weathered external walls", "Chimneys & piers", "Older brick facades"],
    icon: "Wrench",
    imageUrl: "/images/ggd-hero-brick.jpg",
    order: 9,
    active: true,
  },
  {
    id: "srv-extensions",
    slug: "brick-extensions-and-additions",
    title: "Brick Extensions and Additions",
    shortDescription:
      "Brickwork for property extensions, additions and modifications.",
    description:
      "Seamless brickwork tying new living spaces, rear extensions, enclosing openings or garage additions cleanly into your existing brick home.",
    deliverables: [
      "Brick-to-brick toothing & tie-in details",
      "Infilling redundant window or door openings",
      "Closest-match brick & mortar sourcing support",
      "Matching joint profiles & course heights",
    ],
    applications: ["Rear extensions", "Room additions", "Door/window alterations"],
    icon: "Expand",
    imageUrl: "/images/ggd-residence-dusk.jpg",
    order: 10,
    active: true,
  },
  {
    id: "srv-feature-walls",
    slug: "feature-walls-and-decorative-masonry",
    title: "Feature Walls and Decorative Masonry",
    shortDescription:
      "Interior and exterior brick feature walls, decorative patterns and custom architectural finishes.",
    description:
      "Statement interior and exterior brick walls crafted with tactile clay, reclaimed-style or crisp charcoal bricks to add warmth, texture and architectural focal points.",
    deliverables: [
      "Interior living & foyer brick feature walls",
      "Outdoor alfresco & courtyard masonry walls",
      "Decorative corbelling & textured bonding",
      "Precision lighting recess & edge detailing",
    ],
    applications: ["Living rooms", "Alfresco zones", "Entry facades", "Commercial lobbies"],
    icon: "Sparkles",
    imageUrl: "/images/ggd-feature-wall.jpg",
    order: 11,
    active: true,
  },
  {
    id: "srv-piers-columns",
    slug: "brick-piers-and-columns",
    title: "Brick Piers and Columns",
    shortDescription:
      "Masonry piers, pillars, columns and associated brickwork.",
    description:
      "Square, plumb and solidly constructed brick piers, gate pillars, verandah columns and structural masonry supports finished cleanly on all four elevations.",
    deliverables: [
      "Gate & driveway entrance brick piers",
      "Front boundary wall pillars & capping",
      "Porch, portico & alfresco brick columns",
      "Repairs & rebuilding of leaning piers",
    ],
    applications: ["Driveway entries", "Verandahs & alfresco", "Boundary fencing"],
    icon: "Columns3",
    imageUrl: "/images/ggd-boundary-wall.jpg",
    order: 12,
    active: true,
  },
];

const nowIso = new Date().toISOString();

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "prj-study-brick-house",
    slug: "australian-brick-house-facade-study",
    title: "Australian Brick House & Verandah Piers",
    category: "Residential Brickwork",
    location: "Park Ridge Region, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Warm clay-amber face brick", "Neutral recessed mortar", "Brick entry piers"],
    summary:
      "Classic-meets-contemporary Queensland brick home showcasing external face brickwork, full-height brick piers and crisp window sills.",
    description:
      "Focused on low-rise Australian family homes built with honest clay face brick. Covers external brick veneer elevations, garage jambs, sill bricks, damp-proof coursing and matching alfresco brick piers. Actual completed company builds can be uploaded directly via the Admin CMS.",
    scope: [
      "External brick veneer walls around timber or steel frame",
      "Matching front entry & alfresco brick piers",
      "Clean sill brickwork, weep holes & lintel alignment",
      "Evenly tooled mortar joints across all elevations",
    ],
    featured: true,
    imageUrl: "/images/ggd-residence-dusk.jpg",
    gallery: [
      "/images/ggd-residence-dusk.jpg",
      "/images/ggd-bricklayer-craft.jpg",
    ],
    beforeImageUrl: "/images/ggd-bricklayer-craft.jpg",
    afterImageUrl: "/images/ggd-residence-dusk.jpg",
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-farmhouse",
    slug: "australian-brick-farmhouse-acreage-study",
    title: "Rural Brick Farmhouse & Acreage Masonry",
    category: "Residential Brickwork",
    location: "Greenbank & Jimboomba, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Earthy kiln-fired clay brick", "Full-depth verandah columns", "Matched mortar"],
    summary:
      "Brickwork for Australian acreage farmhouses—including wrap-around verandah piers, low garden walls and durable brick external envelopes.",
    description:
      "Built for Queensland rural-residential and acreage living. Brick farmhouses demand sturdy masonry piers supporting wide verandahs, weather-resistant face brick facades, solid garage returns and matching entry gate pillars.",
    scope: [
      "Full wrap-around farmhouse brick veneer",
      "Solid brick verandah & patio support columns",
      "Matching acreage driveway entrance pillars",
      "Low retaining & courtyard garden walls",
    ],
    featured: true,
    imageUrl: "/images/ggd-residence-dusk.jpg",
    gallery: ["/images/ggd-residence-dusk.jpg", "/images/ggd-bricklayer-craft.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-local-store",
    slug: "local-brick-storefront-shopfront-study",
    title: "Local Brick Store & Shopfront Masonry",
    category: "Commercial Brickwork",
    location: "Logan Corridor, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Commercial face brick", "Concrete masonry backing", "Flush weather joints"],
    summary:
      "Low-rise retail shopfronts, corner stores and local business premises finished in hard-wearing Australian brickwork.",
    description:
      "Practical commercial bricklaying tailored for neighbourhood shops, local stores, bakeries, workshops and low-rise business properties—built cleanly around shopfront glazing frames and delivery access openings.",
    scope: [
      "External brick facade for low-rise shops & stores",
      "Clean jambs & piers framing storefront glazing",
      "Durable concrete blockwork rear & storage walls",
      "Coordinated scheduling alongside site builders",
    ],
    featured: false,
    imageUrl: "/images/ggd-bricklayer-craft.jpg",
    gallery: ["/images/ggd-bricklayer-craft.jpg", "/images/ggd-residence-dusk.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-brick-veneer-stage",
    slug: "brick-veneer-wall-laying-stage-study",
    title: "Brick Veneer Wall Laying & String-Line Craft",
    category: "Architectural Brickwork",
    location: "Park Ridge, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Pressed clay bricks", "Mixed mortar bed", "Galvanised cavity ties"],
    summary:
      "Close-up brickwork laying stage illustrating taut string lines, uniform mortar beds and true course alignment.",
    description:
      "Highlights the core discipline behind every straight wall: clean slab set-out, plumb corners, consistent mortar thickness and tidy joints brushed at the right stage.",
    scope: [
      "First-course set-out on concrete slab",
      "Taut string-line & plumb corner alignment",
      "Consistent 10mm horizontal & perpend joints",
      "Clean cavity clearance during laying",
    ],
    featured: false,
    imageUrl: "/images/ggd-bricklayer-craft.jpg",
    gallery: ["/images/ggd-bricklayer-craft.jpg", "/images/ggd-residence-dusk.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-blockwork-garage",
    slug: "concrete-blockwork-garage-shed-study",
    title: "Concrete Blockwork Garage & Farm Shed Walls",
    category: "Blockwork",
    location: "Jimboomba & Browns Plains, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Hollow CMU concrete blocks", "Structural mortar", "Core-fill preparation"],
    summary:
      "Straight, load-ready concrete blockwork for double garages, residential workshops, farm sheds and storage enclosures.",
    description:
      "Durable masonry block construction prepared cleanly for approved core-filling, steel reinforcement, bagging or render finishing.",
    scope: [
      "CMU block laying for garages & outbuildings",
      "Door & roller-shutter opening jamb alignment",
      "Clean control joints & bond-beam courses",
      "Straight render-ready or face-block finish",
    ],
    featured: false,
    imageUrl: "/images/ggd-bricklayer-craft.jpg",
    gallery: ["/images/ggd-bricklayer-craft.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-boundary-piers",
    slug: "brick-boundary-wall-driveway-piers-study",
    title: "Brick Boundary Wall & Driveway Piers",
    category: "Architectural Brickwork",
    location: "Park Ridge QLD 4125 (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Matched house face bricks", "Capped pier courses", "Expansion joints"],
    summary:
      "Front boundary walls, low garden walls and square brick gate pillars built to frame Australian homes and farm driveways.",
    description:
      "Precision front-of-property masonry designed to match your home brickwork—incorporating letterbox recesses, clean pier capping and weather-resistant mortar joints.",
    scope: [
      "Front fence infill panels & low brick walls",
      "Gate & driveway entrance brick piers",
      "Integrated letterbox & return detailing",
      "Clean expansion joints along long runs",
    ],
    featured: false,
    imageUrl: "/images/ggd-residence-dusk.jpg",
    gallery: ["/images/ggd-residence-dusk.jpg", "/images/ggd-bricklayer-craft.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-feature-wall",
    slug: "brick-feature-wall-alfresco-study",
    title: "Brick Feature Wall & Outdoor Alfresco Masonry",
    category: "Feature Walls",
    location: "South Brisbane, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Textured warm clay bricks", "Recessed shadow joints"],
    summary:
      "Tactile interior living-room feature walls and outdoor alfresco brick walls designed to catch warm Queensland sunlight.",
    description:
      "Bespoke decorative brickwork bringing warmth and permanence to living rooms, entry foyers, outdoor BBQ areas and sheltered courtyards.",
    scope: [
      "Interior & alfresco brick feature walls",
      "Custom stretcher, stack or textured bonds",
      "Clean wall returns & corner alignment",
    ],
    featured: false,
    imageUrl: "/images/ggd-residence-dusk.jpg",
    gallery: ["/images/ggd-residence-dusk.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-study-repairs-repointing",
    slug: "brick-repairs-matching-repointing-study",
    title: "Brick Repairs, Matching & Mortar Repointing",
    category: "Repairs and Restoration",
    location: "Springfield & Logan, QLD (Illustrative Study)",
    year: "Reference Study",
    status: "Showcase Study",
    isPlaceholder: true,
    materials: ["Closest-match clay brick", "Colour-matched lime/cement mortar"],
    summary:
      "Replacing cracked or damaged bricks, rebuilding leaning piers and renewing weathered mortar joints on existing Australian walls.",
    description:
      "Careful remediation work to restore the strength, weather resistance and clean appearance of older brick homes, boundary walls and local shops.",
    scope: [
      "Extraction & replacement of damaged bricks",
      "Raking out & repointing weathered joints",
      "Closest-available brick & mortar matching",
      "Clean finishing across repaired elevations",
    ],
    featured: false,
    imageUrl: "/images/ggd-bricklayer-craft.jpg",
    gallery: ["/images/ggd-bricklayer-craft.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

function createDefaultDb(): DatabaseSchema {
  return {
    siteContent: DEFAULT_SITE_CONTENT,
    services: DEFAULT_SERVICES,
    projects: DEFAULT_PROJECTS,
    // Strictly NO fake customer reviews or fabricated ratings
    testimonials: [],
    enquiries: [],
    adminUsers: [
      {
        id: "admin-primary",
        email: "admin@ggdgroup.com.au",
        name: "GGD Group Director",
        passwordHash: hashPassword("GGDAdmin2026!"),
        updatedAt: nowIso,
      },
    ],
  };
}

function ensureDbFile(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    if (process.env.VERCEL && fs.existsSync(BUNDLED_DB_FILE)) {
      fs.copyFileSync(BUNDLED_DB_FILE, DB_FILE);
    } else {
      const initial = createDefaultDb();
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), "utf8");
    }
  }
}

export function readDb(): DatabaseSchema {
  ensureDbFile();
  const raw = fs.readFileSync(DB_FILE, "utf8");
  const parsed = JSON.parse(raw) as DatabaseSchema;

  // Guard against stale general-construction or old non-brick seed files
  const hasLegacyServices = parsed.services?.some(
    (s) =>
      s.slug === "residential-construction" ||
      s.slug === "civil-engineering" ||
      s.slug === "architecture-planning"
  );
  const hasOldProjects =
    !parsed.projects ||
    parsed.projects.length < 8 ||
    parsed.projects.some((p) => p.imageUrl === "/images/ggd-commercial-brick.jpg");
  if (hasLegacyServices || hasOldProjects || !parsed.services || parsed.services.length === 0) {
    const fresh = createDefaultDb();
    fresh.enquiries = parsed.enquiries || [];
    fresh.adminUsers =
      parsed.adminUsers && parsed.adminUsers.length > 0
        ? parsed.adminUsers
        : fresh.adminUsers;
    writeDb(fresh);
    return fresh;
  }

  return parsed;
}

export function writeDb(data: DatabaseSchema): void {
  ensureDbFile();
  const tmpFile = `${DB_FILE}.${crypto.randomBytes(6).toString("hex")}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf8");
  fs.renameSync(tmpFile, DB_FILE);
}

export function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(6).toString("hex")}`;
}

export function generateReferenceNumber(): string {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const code = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `GGD-${y}${m}-${code}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
