export interface MaterialItem {
  id: string;
  name: string;
  tone: string;
  swatchHex: string;
  secondaryHex: string;
  finish: string;
  description: string;
  application: string;
  textureStyle: "smooth" | "textured" | "reclaimed" | "block";
}

export interface ProcessStep {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ServiceAreaItem {
  slug: string;
  name: string;
  region: string;
  postcode?: string;
  summary: string;
  localFocus: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    shortTitle: "Understand the brief",
    description:
      "We discuss your requirements, project location, drawings (if available) and target schedule to understand the exact scope of brickwork.",
    detail: "Residential, commercial & builder enquiries",
  },
  {
    number: "02",
    title: "Site and Project Assessment",
    shortTitle: "Assess ground & plans",
    description:
      "Review site conditions, slab readiness, access, existing masonry (for extensions or repairs), and architectural or engineering documentation.",
    detail: "Drawings, levels & mortar matching review",
  },
  {
    number: "03",
    title: "Quotation and Planning",
    shortTitle: "Clear scope & schedule",
    description:
      "We provide a clear written scope of work, quotation, and proposed programme aligned with your builder or project timeline.",
    detail: "Transparent inclusions with no guesswork",
  },
  {
    number: "04",
    title: "Material Preparation",
    shortTitle: "Coordinate approved stock",
    description:
      "Confirm approved bricks, concrete masonry blocks, mortar colour, ties, flashings and scaffold staging prior to laying.",
    detail: "Consistent batching & clean site delivery",
  },
  {
    number: "05",
    title: "Professional Bricklaying",
    shortTitle: "Laid plumb & true",
    description:
      "Carry out the agreed masonry work with disciplined string-line alignment, consistent mortar joints, cavities, and clean tooling.",
    detail: "Close-up attention to every course",
  },
  {
    number: "06",
    title: "Final Review and Handover",
    shortTitle: "Inspect & finish clean",
    description:
      "Walk through the completed brickwork, clean mortar marks, verify finish quality, and communicate any relevant maintenance guidance.",
    detail: "Site left neat, washed & ready for next trade",
  },
];

export const BRICK_MATERIALS: MaterialItem[] = [
  {
    id: "mat-classic-red",
    name: "Classic Kiln Red",
    tone: "Warm Heritage Clay",
    swatchHex: "#9E4B35",
    secondaryHex: "#7A3624",
    finish: "Wire-cut / Pressed Face",
    description:
      "Timeless kiln-fired red clay brick with rich tonal variation suited to traditional facades, boundary walls, and heritage restorations.",
    application: "Feature facades, extensions & restoration matching",
    textureStyle: "textured",
  },
  {
    id: "mat-sandstone",
    name: "Warm Sandstone",
    tone: "Natural Queensland Ochre",
    swatchHex: "#C9A57C",
    secondaryHex: "#A8835B",
    finish: "Soft Textured Matt",
    description:
      "Sunlit sandstone-toned brickwork that echoes coastal and South East Queensland architecture with understated warmth.",
    application: "Contemporary homes & boundary walls",
    textureStyle: "textured",
  },
  {
    id: "mat-charcoal",
    name: "Obsidian Charcoal",
    tone: "Architectural Slate",
    swatchHex: "#2F3237",
    secondaryHex: "#1E2024",
    finish: "Smooth Architectural Face",
    description:
      "Deep charcoal masonry paired with dark or contrasting mortar for crisp, modern Australian residences and commercial frontages.",
    application: "Modern facades, piers & feature walls",
    textureStyle: "smooth",
  },
  {
    id: "mat-cream-ivory",
    name: "Cream & Ivory",
    tone: "Warm Alabaster",
    swatchHex: "#E3DACB",
    secondaryHex: "#C8BDA9",
    finish: "Smooth / Lightly Rumbled",
    description:
      "Light, refined ivory bricks that soften architectural geometry and reflect Queensland daylight beautifully.",
    application: "Bright residential exteriors & curved walls",
    textureStyle: "smooth",
  },
  {
    id: "mat-textured",
    name: "Textured Earth",
    tone: "Tactile Clay & Amber",
    swatchHex: "#A67C58",
    secondaryHex: "#7D5B3E",
    finish: "Split-Face / Raked Texture",
    description:
      "Deeply textured brickwork designed to catch low morning and afternoon sunlight for dramatic architectural shadow lines.",
    application: "Architectural feature walls & entryways",
    textureStyle: "textured",
  },
  {
    id: "mat-smooth-face",
    name: "Smooth Face Brick",
    tone: "Refined Taupe",
    swatchHex: "#8C8277",
    secondaryHex: "#6E665C",
    finish: "Precision Smooth Face",
    description:
      "Crisp arris edges and clean mineral tones ideal for tight shadow-line joints and contemporary commercial envelopes.",
    application: "Commercial facades & minimalist homes",
    textureStyle: "smooth",
  },
  {
    id: "mat-reclaimed",
    name: "Reclaimed-Style Blend",
    tone: "Weathered Clay & Ash",
    swatchHex: "#8E5E48",
    secondaryHex: "#5B534D",
    finish: "Tumbled Heritage Finish",
    description:
      "Blended, character-rich masonry replicating weathered kiln bricks for interior feature walls, gardens and courtyard architecture.",
    application: "Feature walls, alfresco & character builds",
    textureStyle: "reclaimed",
  },
  {
    id: "mat-cmu-block",
    name: "Concrete Masonry Block",
    tone: "Architectural Grey CMU",
    swatchHex: "#7E8287",
    secondaryHex: "#5A5E63",
    finish: "Honed / Standard Grey Block",
    description:
      "Structural hollow and solid concrete masonry units laid plumb for core-filled walls, retaining structures and commercial builds.",
    application: "Retaining walls, garages & structural cores",
    textureStyle: "block",
  },
];

export const SERVICE_AREAS: ServiceAreaItem[] = [
  {
    slug: "park-ridge",
    name: "Park Ridge",
    region: "Logan City",
    postcode: "4125",
    summary:
      "Our operational base at 20 Mexicanus Dr, supporting new brick homes, boundary walls, piers and blockwork throughout Park Ridge and neighbouring estates.",
    localFocus: "New home brick veneer, boundary walls & extensions",
  },
  {
    slug: "logan",
    name: "Logan",
    region: "Logan City",
    postcode: "4114",
    summary:
      "Residential and commercial bricklaying across the greater Logan corridor, partnering with homeowners, builders and developers.",
    localFocus: "Residential & commercial brickwork, blocklaying & repairs",
  },
  {
    slug: "brisbane",
    name: "Brisbane",
    region: "Greater Brisbane",
    postcode: "4000",
    summary:
      "Architectural brickwork, feature walls, commercial masonry and restoration work across Brisbane suburbs.",
    localFocus: "Architectural facades, repointing & commercial crews",
  },
  {
    slug: "south-brisbane",
    name: "South Brisbane",
    region: "Inner South",
    postcode: "4101",
    summary:
      "Precision bricklaying, extensions, decorative masonry and brick repairs tailored for inner-south homes and commercial buildings.",
    localFocus: "Extensions, feature walls & brick matching",
  },
  {
    slug: "browns-plains",
    name: "Browns Plains",
    region: "Logan City",
    postcode: "4118",
    summary:
      "Dependable masonry services for established residential blocks, new builds, front walls and brick pier construction.",
    localFocus: "Boundary walls, brick piers & repairs",
  },
  {
    slug: "greenbank",
    name: "Greenbank",
    region: "Logan / Scenic Rim",
    postcode: "4124",
    summary:
      "Quality residential brickwork, acreage boundary walls, brick veneer and concrete blockwork for growing Greenbank communities.",
    localFocus: "New home brick veneer & retaining blockwork",
  },
  {
    slug: "jimboomba",
    name: "Jimboomba",
    region: "Logan City",
    postcode: "4280",
    summary:
      "Bricklaying and masonry block solutions for larger rural-residential properties, garages, piers and boundary enclosures.",
    localFocus: "Brick veneer, blockwork & feature walls",
  },
  {
    slug: "springfield",
    name: "Springfield",
    region: "Ipswich / Greater Brisbane",
    postcode: "4300",
    summary:
      "Residential and builder-subcontract bricklaying across Springfield and Springfield Lakes with clean scheduling and finishes.",
    localFocus: "Residential builds & commercial brickwork",
  },
  {
    slug: "greater-brisbane",
    name: "Greater Brisbane",
    region: "South East Queensland",
    postcode: "4000–4305",
    summary:
      "Project enquiries across wider South East Queensland are assessed individually based on scope, access and programme requirements.",
    localFocus: "Custom & commercial masonry enquiries",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Services",
    question: "What bricklaying services do you offer?",
    answer:
      "GGD GROUP PTY LTD focuses exclusively on bricklaying, blockwork and masonry—including residential and commercial bricklaying, brick veneer construction, concrete blocklaying, architectural brickwork, boundary walls, retaining walls (where engineered and approved), brick repairs, repointing, extensions, feature walls, and brick piers and columns.",
  },
  {
    id: "faq-2",
    category: "Services",
    question: "Do you handle residential brickwork?",
    answer:
      "Yes. We work on new homes, brick veneer exteriors, home extensions, front boundary walls, brick piers, and interior or exterior feature walls for homeowners and residential builders.",
  },
  {
    id: "faq-3",
    category: "Services",
    question: "Do you undertake commercial brickwork?",
    answer:
      "Yes. We provide brickwork and blocklaying packages for commercial developments, business premises, and builder/contractor projects where scope, access and programme are clearly defined.",
  },
  {
    id: "faq-4",
    category: "Areas",
    question: "Which areas do you service?",
    answer:
      "We are based at 20 Mexicanus Dr, Park Ridge QLD 4125, Australia, and welcome enquiries across Park Ridge, Logan, Browns Plains, Greenbank, Jimboomba, Springfield, South Brisbane and Greater Brisbane. Service availability is confirmed on enquiry based on project scope and schedule.",
  },
  {
    id: "faq-5",
    category: "Quoting",
    question: "How can I request a quotation?",
    answer:
      "Use our online Request a Quote form to share your contact details, project location, required bricklaying service, and any plans or site photos. We review every enquiry individually and follow up to arrange assessment or discuss scope.",
  },
  {
    id: "faq-6",
    category: "Quoting",
    question: "What information is required for a quote?",
    answer:
      "Helpful details include the project suburb, whether it is new construction or an existing property, architectural drawings or building plans (PDF), approximate wall area or linear metres, preferred brick/block type, site photographs, and your target timeframe.",
  },
  {
    id: "faq-7",
    category: "Repairs",
    question: "Can you match existing brickwork?",
    answer:
      "When working on extensions, additions or brick repairs, we aim to source the closest available brick match and blend mortar colour and joint profile to integrate cleanly with existing masonry. Exact matches depend on brick age and manufacturer availability.",
  },
  {
    id: "faq-8",
    category: "Repairs",
    question: "Do you provide brick repairs and repointing?",
    answer:
      "Yes. We repair damaged brickwork, replace deteriorated bricks, and carry out mortar repointing to renew weathered joints and protect the durability and appearance of existing walls.",
  },
  {
    id: "faq-9",
    category: "Planning",
    question: "How long does a bricklaying project take?",
    answer:
      "Project duration depends on the scale of brickwork, brick or block specification, site access, scaffolding requirements, weather conditions, and whether the work is part of a wider building programme. A realistic schedule is discussed during quotation.",
  },
  {
    id: "faq-10",
    category: "Builders",
    question: "Can you work with builders and contractors?",
    answer:
      "Yes. We collaborate with residential builders, developers, and trade contractors on scheduled bricklaying and blocklaying packages with clear site communication.",
  },
  {
    id: "faq-11",
    category: "Materials",
    question: "Who supplies the bricks and materials?",
    answer:
      "Material supply can be handled either as labour-only (materials supplied by the builder or client) or coordinated supply-and-lay, agreed clearly inside your written project quotation before work commences.",
  },
  {
    id: "faq-12",
    category: "Compliance",
    question: "Are you licensed and insured?",
    answer:
      "Relevant licensing, QBCC registration, ABN details, and insurance documentation should always be confirmed directly for your specific scope of work—especially for regulated structural or retaining wall masonry in Queensland. Please ask during your consultation for current documentation.",
  },
];

export const CRAFTSMANSHIP_POINTS = [
  {
    id: "material",
    index: "01",
    title: "Material Quality",
    description:
      "Selecting consistent brick batches and appropriate masonry units for colour uniformity, weather resistance and architectural longevity.",
    side: "left" as const,
  },
  {
    id: "alignment",
    index: "02",
    title: "Accurate Alignment",
    description:
      "Strict string-line, plumb and level checking across every course so corners, reveals and openings read crisp from every angle.",
    side: "right" as const,
  },
  {
    id: "mortar",
    index: "03",
    title: "Mortar Consistency",
    description:
      "Controlled sand, cement and colour ratios mixed for strong bonding, clean workability and even joint tone across the entire facade.",
    side: "left" as const,
  },
  {
    id: "joint",
    index: "04",
    title: "Joint Finishing",
    description:
      "Flush, ironed, raked or rolled joints tooled cleanly at the right set stage to frame each brick and shed Queensland rain effectively.",
    side: "right" as const,
  },
  {
    id: "appearance",
    index: "05",
    title: "Architectural Appearance",
    description:
      "Balanced bond patterns, clean lintel bearings, neat weep holes and careful detailing that elevate street appeal.",
    side: "left" as const,
  },
  {
    id: "durability",
    index: "06",
    title: "Long-Term Durability",
    description:
      "Proper cavity ties, flashings, expansion joints and clean site practices built to perform through decades of Australian conditions.",
    side: "right" as const,
  },
];

export const WHY_CHOOSE_VALUES = [
  {
    title: "Attention to Detail",
    description: "Sharp perpend lines, level courses and refined brick-to-frame junctions across every elevation.",
    icon: "Ruler",
  },
  {
    title: "Professional Workmanship",
    description: "Disciplined masonry methods focused exclusively on bricklaying, blockwork and associated finishing.",
    icon: "Award",
  },
  {
    title: "Quality-Focused Materials",
    description: "Working with approved bricks, blocks and consistent mortar mixes suited to local conditions.",
    icon: "Layers",
  },
  {
    title: "Reliable Communication",
    description: "Clear updates with homeowners, builders and site supervisors from initial quote to final review.",
    icon: "MessageSquare",
  },
  {
    title: "Project-Focused Planning",
    description: "Sequencing material drops, access and courses around your broader construction schedule.",
    icon: "ClipboardCheck",
  },
  {
    title: "Clean & Refined Finishing",
    description: "Neat mortar tooling, clean wall washes and tidy work areas respected throughout the build.",
    icon: "Sparkles",
  },
  {
    title: "Safety-Conscious Practices",
    description: "Practical, site-safe work habits appropriate for active residential and commercial construction zones.",
    icon: "ShieldCheck",
  },
  {
    title: "Customer-Focused Service",
    description: "Straightforward advice, honest scope discussions and masonry built with long-term pride.",
    icon: "CheckCircle2",
  },
];
