/**
 * Editorial narrative layer for the services page.
 * Keeps the factual service data in services.js untouched while giving each
 * chapter its own storytelling metadata.
 *
 * Depths are an illustrative descent scale, not surveyed figures.
 */
export const serviceNarratives = {
  "water-well-drilling": {
    chapter: "CH. 01 — AT THE SURFACE",
    short: "Surface",
    zone: "Surface zone",
    depth: "0–180 FT",
    mark: "SURFACE",
    marquee: [
      "Fresh water",
      "Borehole & casing",
      "Well placement",
      "Site evaluation",
      "Since 1973",
    ],
    stats: [
      { value: "1973", label: "Serving the region since" },
      { value: "02", label: "States: Georgia & South Carolina" },
      { value: "01–05", label: "Core disciplines on one crew" },
    ],
  },
  hydrofracturing: {
    chapter: "CH. 02 — THE FRACTURE",
    short: "Fracture",
    zone: "Fracture zone",
    depth: "180–320 FT",
    mark: "FRACTURE",
    marquee: [
      "Controlled pressure",
      "Bedrock fissures",
      "Yield enhancement",
      "Low-producing wells",
      "Downhole",
    ],
    stats: [
      { value: "180+", label: "Feet below the surface" },
      { value: "01", label: "Existing well, re-opened" },
      { value: "0", label: "New well required" },
    ],
  },
  "geothermal-ground-loop-system": {
    chapter: "CH. 03 — THE THERMAL LAYER",
    short: "Thermal",
    zone: "Thermal zone",
    depth: "40–400 FT",
    mark: "THERMAL",
    marquee: [
      "Closed loop",
      "Stable ground heat",
      "Heat exchange",
      "Sealed boreholes",
      "Year-round",
    ],
    stats: [
      { value: "58°F", label: "Illustrative stable ground temperature" },
      { value: "Closed", label: "Loop sealed and pressure-tested" },
      { value: "Year", label: "Ground heat through every season" },
    ],
  },
  "vertical-ground-loop-drilling": {
    chapter: "CH. 04 — THE BOREHOLE",
    short: "Borehole",
    zone: "Borehole zone",
    depth: "300+ FT",
    mark: "VERTICAL",
    marquee: [
      "Vertical boreholes",
      "Compact footprint",
      "Loop arrays",
      "Deep drilling",
      "Site space",
    ],
    stats: [
      { value: "300+", label: "Illustrative borehole depth" },
      { value: "Small", label: "Surface footprint required" },
      { value: "Deep", label: "Where ground temperature holds" },
    ],
  },
  "downhole-installation": {
    chapter: "CH. 05 — THE DELIVERY",
    short: "Delivery",
    zone: "Delivery zone",
    depth: "DOWNHOLE",
    mark: "DELIVERY",
    marquee: [
      "Water pumps",
      "Drop pipe",
      "Downhole placement",
      "Pump service",
      "Dependable delivery",
    ],
    stats: [
      { value: "Pumps", label: "Water systems installed and serviced" },
      { value: "In-line", label: "Downhole placement and assembly" },
      { value: "Direct", label: "Answers from estimate to completion" },
    ],
  },
};

export const serviceChapters = [
  { id: "water-well-drilling", short: "Surface", number: "01", depth: "0–180 FT" },
  { id: "hydrofracturing", short: "Fracture", number: "02", depth: "180–320 FT" },
  {
    id: "geothermal-ground-loop-system",
    short: "Thermal",
    number: "03",
    depth: "40–400 FT",
  },
  {
    id: "vertical-ground-loop-drilling",
    short: "Borehole",
    number: "04",
    depth: "300+ FT",
  },
  { id: "downhole-installation", short: "Delivery", number: "05", depth: "DOWNHOLE" },
];
