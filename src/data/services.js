import { homeMedia } from "./homeMedia.js";

export const homeExpertisePanels = [
  {
    id: "water-well-drilling",
    number: "01",
    title: "Water Well Drilling",
    eyebrow: "FRESH WATER SUPPLY",
    description:
      "Fresh water wells planned around regional ground conditions.",
    to: "/services#water-well-drilling",
    image: homeMedia.serviceWellDrilling.src,
    imageAlt: "Davidson Well Drilling technician on site during water well drilling operations",
  },
  {
    id: "hydrofracturing",
    number: "02",
    title: "Hydrofracturing",
    eyebrow: "YIELD ENHANCEMENT",
    description:
      "Downhole fracture stimulation for low-producing bedrock wells.",
    to: "/services#hydrofracturing",
    image: homeMedia.serviceHydrofracturing.src,
    imageAlt: "Hydrofracturing field preparation and wellhead equipment",
  },
  {
    id: "geothermal-ground-loop-system",
    number: "03",
    title: "Geothermal Ground Loop Systems",
    eyebrow: "THERMAL EXCHANGE",
    description:
      "Vertical ground loop drilling and geothermal installation.",
    to: "/services#geothermal-ground-loop-system",
    image: homeMedia.serviceGeothermal.src,
    imageAlt: "Geothermal ground loop drilling and downhole loop installation",
  },
  {
    id: "pump-services",
    number: "04",
    title: "Pump Services",
    eyebrow: "WATER PUMPS & SERVICE",
    description:
      "Pump installation, downhole placement, and pump service.",
    to: "/services#downhole-installation",
    image: homeMedia.introField.src,
    imageAlt: "Water pump installation and service inspection by Davidson Well Drilling",
  },
];

export const detailedServices = [
  {
    id: "water-well-drilling",
    number: "01",
    eyebrow: "CORE CAPABILITY · 01",
    title: "Water Well Drilling",
    subtitle: "Fresh Water Well Drilling for Northeast Georgia & Upstate South Carolina",
    description:
      "Fresh water well drilling planned around your property and regional ground conditions.",
    capabilities: [
      "Site evaluation and well placement",
      "Drilling, casing, and pump integration",
    ],
    image: homeMedia.serviceWellDrilling.src,
    imageAlt: "Davidson Well Drilling technician inspecting water well drilling equipment",
    layoutType: "depth-split",
  },
  {
    id: "hydrofracturing",
    number: "02",
    eyebrow: "CORE CAPABILITY · 02",
    title: "Hydrofracturing",
    subtitle: "Subsurface Fracture Stimulation for Low-Yield Wells",
    description:
      "Controlled downhole pressure opens existing bedrock fractures around a low-yield well.",
    capabilities: [
      "For low-producing drilled wells",
      "Connects natural water-bearing fractures",
    ],
    image: homeMedia.serviceHydrofracturing.src,
    imageAlt: "Field crew preparing downhole hydrofracturing equipment",
    layoutType: "overlap-editorial",
  },
  {
    id: "geothermal-ground-loop-system",
    number: "03",
    eyebrow: "CORE CAPABILITY · 03",
    title: "Geothermal Ground Loop System",
    subtitle: "Closed-Loop Subsurface Heat Exchange Installation",
    description:
      "Closed-loop ground heat exchangers connect your system with stable underground temperatures.",
    capabilities: [
      "Vertical loop placement and sealing",
      "Coordinated with site and system requirements",
    ],
    image: homeMedia.serviceGeothermal.src,
    imageAlt: "Geothermal ground loop installation field operations",
    layoutType: "cross-section",
  },
  {
    id: "vertical-ground-loop-drilling",
    number: "04",
    eyebrow: "CORE CAPABILITY · 04",
    title: "Vertical Ground Loop Drilling",
    subtitle: "Deep Borehole Drilling for Compact Surface Footprints",
    description:
      "Vertical boreholes make room for geothermal loops where the surface footprint is limited.",
    capabilities: [
      "Vertical borehole drilling for loop arrays",
      "Installation designed around available site space",
    ],
    image: homeMedia.serviceGeothermal.src,
    imageAlt: "Vertical ground loop drilling rig and field technician",
    layoutType: "vertical-shaft",
  },
  {
    id: "downhole-installation",
    number: "05",
    eyebrow: "CORE CAPABILITY · 05",
    title: "Downhole Installation & Pump Service",
    subtitle: "Water Pumps, Pump Service & Precision Downhole Placement",
    description:
      "Pump and downhole installation for water wells and geothermal systems.",
    capabilities: [
      "Water pumps and drop pipe",
      "Downhole installation and pump service",
    ],
    image: homeMedia.introField.src,
    imageAlt: "Water pump and downhole installation equipment inspection",
    layoutType: "technical-band",
  },
];

export const howWeWorkSteps = [
  {
    number: "01",
    title: "Understanding Your Needs",
    description:
      "We start by discussing your property location, water or geothermal goals, and site conditions across Northeast Georgia or Upstate South Carolina.",
  },
  {
    number: "02",
    title: "Planning the Right Solution",
    description:
      "Based on your site requirements, we determine the right scope—whether fresh water well drilling, hydrofracturing, pump service, or vertical ground loop installation.",
  },
  {
    number: "03",
    title: "Professional Execution",
    description:
      "Our crew completes the drilling, downhole installation, and system setup with care, clear communication, and respect for your property.",
  },
];

export const whyDavidsonStandards = [
  {
    title: "Established Experience",
    description: "Serving our communities continuously since 1973.",
    icon: "Award",
  },
  {
    title: "Professional Service",
    description: "Dependable scheduling and respectful on-site execution.",
    icon: "Briefcase",
  },
  {
    title: "Reliable Solutions",
    description: "Water wells, pumps, and geothermal loops built to perform.",
    icon: "Droplets",
  },
  {
    title: "Quality Work",
    description: "Careful downhole installation and thorough field workmanship.",
    icon: "ShieldCheck",
  },
  {
    title: "Customer Focus",
    description: "Practical recommendations matched to each property owner's needs.",
    icon: "Users",
  },
  {
    title: "Industry Knowledge",
    description: "Specialized expertise in drilling, hydrofracturing, and loops.",
    icon: "Layers",
  },
  {
    title: "Clear Communication",
    description: "Direct answers from initial estimate through project completion.",
    icon: "MessageSquare",
  },
  {
    title: "Regional Experience",
    description: "Deep familiarity with Northeast Georgia and Upstate South Carolina.",
    icon: "MapPin",
  },
];

export const workGalleryItems = [
  {
    id: "work-01",
    category: "Water Well Drilling",
    title: "Fresh Water Well Drilling & Wellhead Setup",
    region: "Northeast Georgia & Upstate South Carolina",
    description: "Field drilling and wellhead completion.",
    image: homeMedia.serviceWellDrilling.src,
    alt: "Davidson Well Drilling technician working at a fresh water well site",
    aspectClass: "aspect-[16/11]",
    spanClass: "lg:col-span-7",
  },
  {
    id: "work-02",
    category: "Pump Services",
    title: "Water Pump & Downhole System Service",
    region: "Northeast Georgia & Upstate South Carolina",
    description: "Pump inspection and downhole assembly service.",
    image: homeMedia.introField.src,
    alt: "Water pump and downhole equipment inspection on site",
    aspectClass: "aspect-[4/5]",
    spanClass: "lg:col-span-5",
  },
  {
    id: "work-03",
    category: "Hydrofracturing",
    title: "Bedrock Well Hydrofracturing Operations",
    region: "Northeast Georgia & Upstate South Carolina",
    description: "Downhole fracture stimulation in bedrock wells.",
    image: homeMedia.serviceHydrofracturing.src,
    alt: "Field preparation for water well hydrofracturing service",
    aspectClass: "aspect-[4/3]",
    spanClass: "lg:col-span-5",
  },
  {
    id: "work-04",
    category: "Geothermal Installation",
    title: "Vertical Ground Loop Drilling & Installation",
    region: "Northeast Georgia & Upstate South Carolina",
    description: "Vertical borehole drilling and geothermal loop installation.",
    image: homeMedia.serviceGeothermal.src,
    alt: "Vertical ground loop drilling and geothermal installation project",
    aspectClass: "aspect-[16/10]",
    spanClass: "lg:col-span-7",
  },
];
