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

const DEFAULT_SITE_CONTENT: SiteContent = {
  companyName: "GGD GROUP",
  legalName: "GGD GROUP PTY LTD",
  tagline: "Precision Construction & Architectural Building Services",
  heroEyebrow: "PARK RIDGE, QUEENSLAND · CONSTRUCTION & BUILDING SERVICES",
  heroHeadlineLine1: "Building Your Vision,",
  heroHeadlineLine2: "Creating Your",
  heroHeadlineAccent: "Future.",
  heroIntro:
    "GGD GROUP PTY LTD delivers architectural residential builds, commercial developments, civil engineering, and structural renovations across South East Queensland with precision, transparency, and enduring craftsmanship.",
  heroImage: "/images/hero-architecture.jpg",
  aboutHeading: "We engineer with clarity. We build to endure.",
  aboutLead:
    "Headquartered in Park Ridge, Queensland, GGD GROUP PTY LTD brings disciplined construction management, structural expertise, and architectural execution to every build.",
  aboutBody:
    "Every structure begins with rigorous planning, transparent communication, and respect for both budget and programme. From ground-up residential and commercial construction to complex civil works and full-scale renovations, our team oversees every detail from pre-construction feasibility to final handover.",
  mission:
    "To deliver structurally sound, architecturally refined construction projects on schedule and with complete transparency—creating lasting value for homeowners, developers, and commercial partners across Queensland.",
  vision:
    "To be South East Queensland's most trusted full-service construction partner, recognized for uncompromising site safety, build integrity, and modern building excellence.",
  safetyCommitment:
    "Zero-compromise Work Health & Safety (WHS) protocols govern every site we manage. Every contractor, trade, and site supervisor operates under strict Safe Work Method Statements (SWMS), continuous hazard audits, and Queensland building safety standards.",
  qualityCommitment:
    "Every phase of construction undergoes structured quality assurance checkpoints—from geotechnical preparation and structural framing to architectural finishes—ensuring durable performance and crisp detailing.",
  aboutImage: "/images/about-studio.jpg",
  address: "20 Mexicanus Dr",
  suburbStatePostcode: "Park Ridge QLD 4125",
  country: "Australia",
  phoneDisplay: "+61 7 3000 0000",
  phoneHref: "+61730000000",
  whatsappNumber: "61400000000",
  email: "info@ggdgroup.com.au",
  businessHours: "Mon – Fri: 7:00 AM – 5:30 PM · Sat: By Appointment",
  mapEmbedUrl:
    "https://www.google.com/maps?q=20+Mexicanus+Dr,+Park+Ridge+QLD+4125,+Australia&output=embed",
  abnNote: "GGD GROUP PTY LTD · Park Ridge QLD 4125, Australia",
};

const DEFAULT_SERVICES: Service[] = [
  {
    id: "srv-residential",
    slug: "residential-construction",
    title: "Residential Construction",
    shortDescription:
      "Bespoke architectural homes, custom residences, and multi-dwelling builds tailored for modern Queensland living.",
    description:
      "From architecturally designed custom homes to knockdown-rebuilds and multi-residential developments, we manage every stage of construction with precision scheduling, transparent cost control, and refined material finishes.",
    deliverables: [
      "Custom Architectural New Homes",
      "Knockdown & Rebuild Construction",
      "Duplexes, Townhouses & Dual Occupancy",
      "Turnkey Project Delivery & Handover",
    ],
    icon: "Home",
    imageUrl: "/images/project-residential.jpg",
    order: 1,
    active: true,
  },
  {
    id: "srv-commercial",
    slug: "commercial-construction",
    title: "Commercial Construction",
    shortDescription:
      "Purpose-built retail, office, industrial, and mixed-use facilities engineered for operational efficiency and longevity.",
    description:
      "We partner with commercial developers, investors, and business owners to deliver high-performing commercial environments—balancing structural durability, compliance, and disciplined programme management.",
    deliverables: [
      "Office & Mixed-Use Developments",
      "Retail & Hospitality Base Builds",
      "Industrial & Warehouse Facilities",
      "Commercial Fit-Outs & Upgrades",
    ],
    icon: "Building2",
    imageUrl: "/images/project-commercial.jpg",
    order: 2,
    active: true,
  },
  {
    id: "srv-building",
    slug: "building-construction",
    title: "Building Construction",
    shortDescription:
      "Comprehensive structural building works from foundations and concrete slabs to steel framing and full envelope completion.",
    description:
      "Our core building construction division executes complete structural packages with licensed trades, strict site supervision, and full adherence to the National Construction Code (NCC) and Australian Standards.",
    deliverables: [
      "Structural Concrete & Foundations",
      "Steel & Timber Structural Framing",
      "Full Building Envelope & Roofing",
      "Code Compliance & Certification Coordination",
    ],
    icon: "HardHat",
    imageUrl: "/images/project-building.jpg",
    order: 3,
    active: true,
  },
  {
    id: "srv-renovation",
    slug: "renovation-remodeling",
    title: "Renovation & Remodeling",
    shortDescription:
      "Structural extensions, full-home transformations, and architectural remodeling that elevate existing spaces.",
    description:
      "Whether reconfiguring a residence for open-plan contemporary living or modernizing a commercial asset, we handle structural alterations, load-bearing modifications, and seamless extensions.",
    deliverables: [
      "Full Structural Home Renovations",
      "Second-Storey & Rear Extensions",
      "Kitchen, Bathroom & Living Remodels",
      "Commercial Refurbishments",
    ],
    icon: "Hammer",
    imageUrl: "/images/renovation-after.jpg",
    order: 4,
    active: true,
  },
  {
    id: "srv-interior-exterior",
    slug: "interior-exterior-work",
    title: "Interior & Exterior Work",
    shortDescription:
      "Architectural facades, cladding, outdoor living structures, bespoke joinery, and high-grade interior finishes.",
    description:
      "The difference between an ordinary build and a landmark property lies in the finish. We execute crisp architectural facades, stone and timber cladding, alfresco pavilions, and tailored interior detailing.",
    deliverables: [
      "Architectural Facades & Cladding Systems",
      "Custom Joinery, Stonework & Flooring",
      "Outdoor Pavilions, Decking & Hardscaping",
      "Rendering, Glazing & Fine Architectural Finishes",
    ],
    icon: "Layers",
    imageUrl: "/images/project-interior.jpg",
    order: 5,
    active: true,
  },
  {
    id: "srv-civil",
    slug: "civil-engineering",
    title: "Civil Engineering",
    shortDescription:
      "Earthworks, drainage, retaining structures, site preparation, and civil infrastructure engineered for lasting stability.",
    description:
      "Every enduring building rests on sound civil engineering. We coordinate site preparation, bulk earthworks, stormwater drainage, engineered retaining walls, and driveway/access infrastructure.",
    deliverables: [
      "Site Preparation & Bulk Earthworks",
      "Engineered Retaining Walls & Footings",
      "Stormwater Drainage & Civil Services",
      "Access Roads, Pavements & Subdivision Prep",
    ],
    icon: "Compass",
    imageUrl: "/images/project-civil.jpg",
    order: 6,
    active: true,
  },
  {
    id: "srv-architecture",
    slug: "architecture-planning",
    title: "Architecture & Planning",
    shortDescription:
      "Concept design, feasibility studies, council approvals, and coordinated architectural documentation.",
    description:
      "We bridge design ambition and buildability from day one—aligning architectural concepts, structural engineering, site orientation, and council development approvals to avoid costly variations during construction.",
    deliverables: [
      "Site Feasibility & Concept Planning",
      "Architectural Drafting & 3D Visualization",
      "Development & Building Approval Coordination",
      "Value Engineering & Constructability Reviews",
    ],
    icon: "Ruler",
    imageUrl: "/images/hero-architecture.jpg",
    order: 7,
    active: true,
  },
  {
    id: "srv-contracting",
    slug: "general-contracting",
    title: "General Contracting",
    shortDescription:
      "End-to-end head contracting, trade procurement, cost management, and site supervision under one accountable partner.",
    description:
      "As your principal contractor, GGD GROUP PTY LTD coordinates all subcontractors, material procurement, quality inspections, WHS compliance, and milestone reporting through a single dedicated point of contact.",
    deliverables: [
      "Principal Head Contracting",
      "Subcontractor Procurement & Scheduling",
      "Transparent Cost & Variation Control",
      "Dedicated Site Supervision & Progress Reporting",
    ],
    icon: "ClipboardCheck",
    imageUrl: "/images/about-studio.jpg",
    order: 8,
    active: true,
  },
];

const nowIso = new Date().toISOString();

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "prj-park-ridge-pavilion",
    slug: "park-ridge-architectural-residence",
    title: "Park Ridge Pavilion Residence",
    category: "Residential Construction",
    location: "Park Ridge, QLD",
    year: "2025",
    summary:
      "Cantilevered concrete, dark steel, and floor-to-ceiling architectural glazing designed for seamless indoor-outdoor Queensland living.",
    description:
      "A bespoke single- and double-volume contemporary residence showcasing exposed structural concrete soffits, dark anodized aluminum glazing, natural limestone masonry, and a central landscaped courtyard.",
    scope: [
      "Full Structural Concrete & Steel Frame",
      "Custom Architectural Glazing",
      "Bespoke Interior Joinery & Stonework",
      "Landscaped Courtyard & Pool Surrounds",
    ],
    featured: true,
    imageUrl: "/images/project-residential.jpg",
    gallery: [
      "/images/project-residential.jpg",
      "/images/hero-architecture.jpg",
      "/images/project-interior.jpg",
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-brisbane-commercial-hub",
    slug: "south-east-commercial-centre",
    title: "Loganlea Commercial Precinct",
    category: "Commercial Construction",
    location: "Logan, QLD",
    year: "2025",
    summary:
      "Modern multi-storey commercial office and retail development featuring a dark charcoal architectural facade and high-efficiency glazed curtain wall.",
    description:
      "Engineered for commercial versatility and street presence, this project integrates structural concrete slabs, an aluminum and glass facade system, and flexible open-plan commercial floorplates.",
    scope: [
      "Base Building Construction",
      "Commercial Facade & Glazing",
      "Civil Access & Car Parking Works",
      "General Contracting & Compliance",
    ],
    featured: true,
    imageUrl: "/images/project-commercial.jpg",
    gallery: ["/images/project-commercial.jpg", "/images/project-building.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-southside-transformation",
    slug: "structural-home-remodel-transformation",
    title: "Brisbane Southside Full Remodel",
    category: "Renovation & Remodeling",
    location: "Brisbane Southside, QLD",
    year: "2025",
    summary:
      "Complete structural strip-out and architectural remodeling transforming a dated residence into a light-filled luxury living space.",
    description:
      "Removing load-bearing internal partitions and introducing concealed structural steel beams allowed us to open the entire floorplate to natural light, finished with honed stone, dark architectural joinery, and seamless glazing.",
    scope: [
      "Structural Steel Beam Integration",
      "Open-Plan Floorplate Reconfiguration",
      "Custom Kitchen & Architectural Joinery",
      "Complete Interior & Exterior Modernization",
    ],
    featured: true,
    imageUrl: "/images/renovation-after.jpg",
    gallery: ["/images/renovation-after.jpg", "/images/renovation-before.jpg"],
    beforeImageUrl: "/images/renovation-before.jpg",
    afterImageUrl: "/images/renovation-after.jpg",
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-interior-pavilion",
    slug: "contemporary-interior-exterior-pavilion",
    title: "Rochedale Architectural Interiors",
    category: "Interior & Exterior Work",
    location: "Rochedale, QLD",
    year: "2024",
    summary:
      "Refined interior architecture and exterior pavilion finishes pairing warm timber joinery, travertine surfaces, and expansive sliding glass.",
    description:
      "A comprehensive interior and exterior finishing package executed with millimetre-accurate joinery, acoustic timber ceilings, architectural lighting integration, and weather-resistant exterior facade cladding.",
    scope: [
      "Bespoke Timber & Stone Joinery",
      "Architectural Facade Cladding",
      "Indoor-Outdoor Alfresco Transition",
      "Precision Lighting & Surface Finishes",
    ],
    featured: false,
    imageUrl: "/images/project-interior.jpg",
    gallery: ["/images/project-interior.jpg", "/images/about-studio.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-civil-infrastructure",
    slug: "qld-site-civil-engineering-works",
    title: "Park Ridge Civil & Site Works",
    category: "Civil Engineering",
    location: "Park Ridge, QLD",
    year: "2024",
    summary:
      "Engineered bulk earthworks, retaining wall systems, stormwater drainage, and structural pad preparation for residential and commercial lots.",
    description:
      "Comprehensive civil engineering and groundworks package preparing sloping Queensland terrain for multi-stage building construction with full geotechnical certification and drainage compliance.",
    scope: [
      "Bulk Earthworks & Cut-and-Fill",
      "Engineered Concrete Retaining Structures",
      "Stormwater & Underground Services",
      "Structural Slab Pad Preparation",
    ],
    featured: false,
    imageUrl: "/images/project-civil.jpg",
    gallery: ["/images/project-civil.jpg", "/images/project-building.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
  {
    id: "prj-structural-building",
    slug: "structural-steel-building-package",
    title: "Crestmead Structural Building Works",
    category: "Building Construction",
    location: "Crestmead, QLD",
    year: "2024",
    summary:
      "Heavy structural steel and concrete construction package delivered under strict WHS governance and milestone scheduling.",
    description:
      "End-to-end structural building construction encompassing deep footings, tilt-up concrete elements, structural steel erection, and envelope weatherproofing for a commercial-industrial facility.",
    scope: [
      "Deep Footings & Industrial Slab",
      "Structural Steel Fabrication & Erection",
      "Roofing & Insulated Cladding Envelope",
      "Principal Head Contracting",
    ],
    featured: false,
    imageUrl: "/images/project-building.jpg",
    gallery: ["/images/project-building.jpg", "/images/project-commercial.jpg"],
    createdAt: nowIso,
    updatedAt: nowIso,
  },
];

function createDefaultDb(): DatabaseSchema {
  return {
    siteContent: DEFAULT_SITE_CONTENT,
    services: DEFAULT_SERVICES,
    projects: DEFAULT_PROJECTS,
    // Strictly NO fake reviews, fake awards, or fake statistics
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
  return JSON.parse(raw) as DatabaseSchema;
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

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
