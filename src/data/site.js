export const company = {
  name: "Davidson Well Drilling",
  legalName: "Davidson Well Drilling, Inc.",
  phone: "(706) 754-6033",
  phoneHref: "tel:+17067546033",
  tollFree: "(800) 204-1483",
  tollFreeHref: "tel:+18002041483",
  email: "info@davidsonwelldrillinginc.com",
  street: "3454 Old Historic 441",
  city: "Turnerville",
  state: "GA",
  zip: "30580",
  mailing: "PO Box 28, Turnerville, GA 30580",
  founded: "1973",
  region: "Northeast Georgia & Western South Carolina",
  regionLong: "Northeast Georgia and Western South Carolina",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=3454+Old+Historic+441%2C+Turnerville%2C+GA+30580",
};

export const navServices = [
  {
    slug: "water-wells",
    title: "Water wells & systems",
    short: "New residential and commercial wells, and the system around them.",
  },
  {
    slug: "pumps",
    title: "Pumps & pump service",
    short: "Pump sales, service and the equipment that keeps water moving.",
  },
  {
    slug: "hydro-fracturing",
    title: "Hydro-fracturing",
    short: "An option to discuss when an existing well is producing less water.",
  },
  {
    slug: "geothermal",
    title: "Geothermal vertical loops",
    short: "Ground-loop drilling and down-hole installation.",
  },
  {
    slug: "site-work",
    title: "Trenching, excavating & abandonment",
    short: "Site work, line trenches and closing an unused well.",
  },
];

export const scenarios = [
  {
    title: "I need a well for a new property.",
    note: "New construction, land, or a property without a dependable supply.",
    to: "/services/water-wells",
  },
  {
    title: "My well is producing less water.",
    note: "Output has dropped, or it never kept up with demand.",
    to: "/services/hydro-fracturing",
  },
  {
    title: "I need pump sales or service.",
    note: "No water, low pressure, or a pump that isn’t acting right.",
    to: "/services/pumps",
  },
  {
    title: "I’m planning a commercial water system.",
    note: "A business, farm, or property with larger demand.",
    to: "/services/water-wells#commercial",
  },
  {
    title: "I’m exploring geothermal.",
    note: "A ground-loop project, working with your HVAC contractor.",
    to: "/services/geothermal",
  },
  {
    title: "I need trenching, excavation, or well abandonment.",
    note: "Site work, line trenches, or permanently closing a well.",
    to: "/services/site-work",
  },
];

export const homeFaqs = [
  {
    question: "What should I do if my well’s water output has decreased?",
    answer:
      "Start with what changed and when — no water at all, lower pressure, or a well that struggles during heavy use. Call Davidson and describe the well’s history and symptoms. If you have well records, pump information or previous service paperwork, have it nearby; it helps the conversation start in the right place.",
  },
  {
    question: "Do I need a new well, or could hydro-fracturing be an option?",
    answer:
      "Hydro-fracturing is one service Davidson lists for existing wells with low yield, but it is not right for every well and it is not guaranteed to restore output. The first step is a conversation about the well’s construction, history and symptoms. A new well may still be the better answer.",
  },
  {
    question: "What kinds of well and pump systems does Davidson work on?",
    answer:
      "Residential and commercial water wells and well systems, pump sales and pump service, hydro-fracturing, geothermal vertical loops, trenching, excavating and well abandonment. If you are not sure which one applies, call and describe the situation.",
  },
  {
    question: "Does Davidson install complete geothermal heating and cooling systems?",
    answer:
      "Davidson’s published scope is the vertical ground loop: drilling and down-hole installation. The geothermal or HVAC contractor specifies the system and handles the indoor equipment and commissioning. How the work is coordinated is discussed before the project begins.",
  },
  {
    question: "What areas does Davidson serve?",
    answer:
      "Northeast Georgia and Western South Carolina. The office is in Turnerville, Georgia. Call with your town, county or property address to confirm availability for your site.",
  },
  {
    question: "How do I request an estimate?",
    answer:
      "Call (706) 754-6033 or use the estimate form. Include the property location, the service you are considering, and a short description of the issue or project. If you are not sure which service fits, say so — that is a fine place to start.",
  },
];

export const faqGroups = [
  {
    id: "wells",
    label: "Wells & well systems",
    items: [
      {
        question: "Do you drill both residential and commercial wells?",
        answer:
          "Yes. Davidson lists residential and commercial water wells and well systems among its services. Call with the property type and intended use so the conversation can start with the right questions.",
      },
      {
        question: "What information helps when I call about a new well?",
        answer:
          "The property location, what the water will serve, and anything you know about the site — access, power, existing structures, and any prior well records. If the property has an older well, bring what you have on its depth, casing, pump and service history.",
      },
      {
        question: "Can Davidson work on a well it did not drill?",
        answer:
          "Pump sales and service, hydro-fracturing and well abandonment are listed services, and well systems are part of the company’s published work. Describe the well and its history when you call, and Davidson can tell you whether it is work the team can take on.",
      },
      {
        question: "How is the right pump chosen for a well?",
        answer:
          "A pump has to suit the well, the water level and the demand it serves. Davidson can talk through what is known about your well and system; the details of a replacement are confirmed with the team rather than decided from a web page.",
      },
      {
        question: "Do you offer water testing or water treatment?",
        answer:
          "Water testing, treatment and maintenance are not listed here as services. Call Davidson directly to ask what is currently available.",
      },
    ],
  },
  {
    id: "pumps",
    label: "Pumps & service",
    items: [
      {
        question: "How do I know if my pump may be failing?",
        answer:
          "Common signs include no water, low or uneven pressure, a pump that cycles on and off, a tripped breaker, or unfamiliar noise from the system. These symptoms can have more than one cause, so the useful next step is a conversation about what you are seeing and hearing.",
      },
      {
        question: "Does Davidson sell pumps?",
        answer:
          "Yes. Pump sales and pump service are listed services. The company’s published information names Franklin Electric submersible pumps; call to confirm current models, availability and what fits your well.",
      },
      {
        question: "What should I have ready when I call about a pump?",
        answer:
          "The property location, what the system serves, when the problem started, and any details you have on the pump, pressure tank or well — including age, model information or service records.",
      },
      {
        question: "Can you look at a system another company installed?",
        answer:
          "Call and describe the system and the problem. Davidson can tell you whether it is work the team can take on and what information would help.",
      },
    ],
  },
  {
    id: "hydro-fracturing",
    label: "Hydro-fracturing",
    items: [
      {
        question: "What is hydro-fracturing?",
        answer:
          "Hydro-fracturing is a well service Davidson lists for existing wells with low yield. The process and whether it suits a particular well depend on the well itself. Ask Davidson to explain what would be involved for yours before any work is scheduled.",
      },
      {
        question: "Will hydro-fracturing restore my well?",
        answer:
          "There is no guarantee. Hydro-fracturing is an option to evaluate, not a promised fix. Davidson can review the well’s history and symptoms with you and explain whether it may be appropriate. A new well may still be the better answer.",
      },
      {
        question: "How do I know whether my well might qualify?",
        answer:
          "Start with the well’s history: when it was drilled, how it has performed, what changed, and what pump and system are in place. Those details help Davidson decide what to look at next. Suitability is a site-specific question, not something this page can answer.",
      },
      {
        question: "Does hydro-fracturing replace drilling a new well?",
        answer:
          "Sometimes it may be worth discussing as an alternative. In other cases a new well is the more sensible path. The point of the first conversation is to work out which situation you are in.",
      },
      {
        question: "What happens during the work?",
        answer:
          "Davidson will explain the process and the next steps for your property before proceeding. Details such as water use and any additives should come directly from the company for your specific well, not from a general web page.",
      },
    ],
  },
  {
    id: "geothermal",
    label: "Geothermal",
    items: [
      {
        question: "Does Davidson install complete geothermal heating and cooling systems?",
        answer:
          "Davidson’s published scope focuses on the vertical ground loop — drilling and down-hole installation. The geothermal or HVAC contractor specifies the system and handles the indoor equipment and commissioning.",
      },
      {
        question: "Who designs the loop?",
        answer:
          "Loop design is coordinated with your geothermal or HVAC contractor, who is responsible for the system design. Davidson’s part is the drilling and installation of the vertical loop, working to that plan.",
      },
      {
        question: "Can Davidson work with my HVAC contractor?",
        answer:
          "Yes — coordination with the geothermal or HVAC contractor is part of a ground-loop project. Call to talk through the sequence, site access and what each part of the team is responsible for.",
      },
      {
        question: "Will geothermal reduce my energy bills?",
        answer:
          "That depends on the building, the system design and how the property is used. Ask your geothermal or HVAC contractor for an assessment of your property. For any federal, state or utility program, check the current terms directly with the program before relying on them.",
      },
    ],
  },
  {
    id: "estimates",
    label: "Estimates & service area",
    items: [
      {
        question: "What areas does Davidson serve?",
        answer:
          "Northeast Georgia and Western South Carolina, with the office in Turnerville, Georgia. Call with your town, county or property address to confirm availability for your site.",
      },
      {
        question: "How do I request an estimate?",
        answer:
          "Call (706) 754-6033, use the toll-free number (800) 204-1483, email info@davidsonwelldrillinginc.com, or send the estimate form on this site. Include the property location, the service you are considering, and a short description.",
      },
      {
        question: "What should I include in an estimate request?",
        answer:
          "The property location or ZIP code, the best way to reach you, what you are trying to solve, and whether there is an existing well, pump or system. Photos and well records can help, but keep the first message brief.",
      },
      {
        question: "How soon will I hear back?",
        answer:
          "Timing depends on the work in the field and the time of year. This site does not promise a response time. If your situation is urgent, calling is the most direct way to reach the team.",
      },
      {
        question: "Is there a charge for an estimate?",
        answer:
          "This site does not quote estimate or visit charges. Ask Davidson when you call so the cost of any visit is clear before it is scheduled.",
      },
    ],
  },
];

export const trustPoints = [
  {
    label: "Family-owned",
    detail: "A local business, not a call center.",
  },
  {
    label: "Serving the region since 1973",
    detail: "Turnerville, Georgia is home base.",
  },
  {
    label: "Residential & commercial",
    detail: "Well and water systems for both.",
  },
  {
    label: "One team for the work",
    detail: "Wells, pumps, loops and site work.",
  },
];

export const gallery = [
  {
    src: "/images/system-controls.jpg",
    alt: "A pressure tank, pump controller and pressure switch mounted against a block wall inside a pump house.",
    caption: "Pump controls and pressure equipment, checked as part of a service visit.",
    note: "Illustrative field image",
    position: "object-[50%_50%]",
  },
  {
    src: "/images/trench-detail.jpg",
    alt: "A narrow line trench cut across a lawn toward a house, with an excavator bucket beside it.",
    caption: "A line trench cut toward the building, before the pipe goes in.",
    note: "Illustrative field image",
    position: "object-center",
  },
  {
    src: "/images/ground-loop.jpg",
    alt: "Long coils of black pipe laid in an open trench across a green field, with an excavator working behind.",
    caption: "Ground-loop pipe laid in an open trench during a loop installation.",
    note: "Illustrative field image",
    position: "object-[50%_55%]",
  },
];
