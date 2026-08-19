/* ============================================================
   AFZAL OS — Owner Profile Data Contract
   Single source of truth. Nothing identity-bearing is hard-coded
   anywhere else. The visual reference OS was used for behaviour only;
   none of its identity, brands, links, or copy appear in this build.
   ============================================================ */

export const ownerProfile = {
  identity: {
    fullName: "Mohammed Afzal",
    shortName: "AFZAL",
    osName: "AFZAL OS",
    domain: "afzalxq.me",
    domainUrl: "https://afzalxq.me",
    location: "Puttur, Karnataka, India",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST · GMT+5:30",
    pronouns: "they/them", // owner marked TBD; neutral default
    roles: [
      "AI Builder",
      "AI Product Builder",
      "Data Science",
      "Web Systems Builder",
      "Software / Product Builder",
    ],
    headline: "AI Builder · Data Science · Web Systems",
    intro:
      "I build AI-powered products, intelligent systems, websites and digital experiences.",
    positioning:
      "I build AI-powered products, intelligent systems, websites and digital experiences that turn ideas into working products.",
    portrait: "assets/avatar/avatar.png",
    companion: "assets/avatar/companion.png",
    mark: "assets/avatar/mark.png",
    face: "assets/avatar/face.png",
    bootHero: "assets/avatar/boot-hero.png",
    status: "BUILDING",
  },

  imageGeneration: {
    mode: "approved-assets-only",
    provider: "",
    model: "",
    apiKeyEnvironmentVariable: "",
    approvedSourceImages: ["ChatGPT pixel-art streetwear character (Mohammed Afzal)"],
    likenessNotes:
      "Pixel-art streetwear character supplied by owner: black NY hoodie, cargo pants, Nike sling bag, AJ1 sneakers, sunglasses, short hair + beard. Single pose; companion states expressed via motion/UI, not extra art.",
    requiredOutputs: ["portrait", "companion", "nav mark"],
    finalApprovalBy: "Mohammed Afzal",
  },

  conversion: {
    primaryLabel: "LET'S BUILD SOMETHING",
    primaryApp: "contact",
    secondaryLabel: "EXPLORE MY WORK",
    secondaryApp: "projects",
    buildYourOwnApp: "contact",
    bookingUrl: "https://calendly.com/mohammedafzalxq/new-meeting-1",
    whatsappUrl: "", // TBD
    email: "mohammedafzalxq@gmail.com",
    phone: "8431983285",
    emergencyLabel: "", // none
    availability: "", // TBD
  },

  // No metrics supplied. Do NOT invent. Empty = the UI shows an honest
  // "evidence coming" state instead of fabricated numbers.
  metrics: [],

  services: [
    {
      no: "01",
      name: "AI Product / Application Development",
      body:
        "Turning an idea into a working AI-powered product — from the core model logic to a usable interface people can actually operate.",
    },
    {
      no: "02",
      name: "Premium Websites & Digital Experiences",
      body:
        "Designed and built for real users: fast, clear, conversion-aware web systems, not templates.",
    },
    {
      no: "03",
      name: "AI Automation / Agents / Intelligent Systems",
      body:
        "Automations and AI agents that remove repetitive work and turn manual processes into systems.",
    },
  ],

  projects: [
    {
      id: "topguard",
      name: "Top Guard Roofing",
      client: "Top Guard Roofing",
      category: "Business Website",
      role: "Design & Development",
      dates: "",
      problem: "",
      intervention: "Website design and development.",
      outcome: "",
      outcomeStatus: "private",
      url: "https://topguardroofing.vercel.app/",
      repository: "https://github.com/beastdrgo/topguard-roofing",
      stack: [],
      featured: true,
      accent: "#3b82f6",
    },
    {
      id: "gingersnap",
      name: "GingerSnap Beauty",
      client: "GingerSnap Beauty",
      category: "Beauty",
      role: "Design & Development",
      dates: "",
      problem: "",
      intervention: "Website design and development.",
      outcome: "",
      outcomeStatus: "private",
      url: "https://gingersnapbeauty.vercel.app/",
      repository: "https://github.com/beastdrgo/ginger-snap-beauty",
      stack: [],
      featured: true,
      accent: "#ec4899",
    },
    {
      id: "willmary",
      name: "Willmary's Beauty Spa",
      client: "Willmary's Beauty Spa",
      category: "Beauty & Spa",
      role: "Design & Development",
      dates: "",
      problem: "",
      intervention: "Website design and development.",
      outcome: "",
      outcomeStatus: "private",
      url: "https://willmarysbeauty-spa.vercel.app/",
      repository: "https://github.com/beastdrgo/willmary-beauty-spa",
      stack: [],
      featured: true,
      accent: "#a855f7",
    },
    {
      id: "nishmas",
      name: "Nishma's Delights",
      client: "Nishma's Delights",
      category: "Food / Hospitality",
      role: "Design & Development",
      dates: "",
      problem: "",
      intervention: "Website design and development.",
      outcome: "",
      outcomeStatus: "private",
      url: "https://nishmas-delights.vercel.app/",
      repository: "https://github.com/beastdrgo/nishmas-delights",
      stack: [],
      featured: true,
      accent: "#f59e0b",
    },
    {
      id: "snowspoon",
      name: "Snow Spoon",
      client: "Snow Spoon",
      category: "Food / Hospitality",
      role: "Digital Experience / Website",
      dates: "",
      problem: "",
      intervention: "Digital experience and website.",
      outcome: "",
      outcomeStatus: "private",
      url: "https://www.snowspoon.in",
      repository: "https://github.com/beastdrgo/snowspoon",
      stack: [],
      featured: true,
      accent: "#06b6d4",
    },
  ],

  // Client outcomes — none approved yet. Kept empty on purpose.
  clientCases: [],
  testimonials: [],
  videos: [],
  music: [],

  journey: [
    { year: "2022", title: "The first chapter", body: "Started the engineering journey.", tag: "Beginning" },
    { year: "2022", title: "Into Computer / Data Science", body: "Studied computer science and data science fundamentals.", tag: "Foundation" },
    { year: "2023", title: "Academic ≠ mastery", body: "Realised exam knowledge wasn't enough for practical mastery. Building real things accelerates learning.", tag: "Lesson" },
    { year: "2023", title: "The AI boom", body: "The AI wave sharpened the interest in technology and where it was heading.", tag: "Turning point" },
    { year: "2023", title: "Learning to program", body: "Started learning programming and Python in earnest.", tag: "Skill" },
    { year: "2024", title: "Started building websites", body: "Moved from tutorials to shipping real websites for real use.", tag: "Ship" },
    { year: "2024", title: "Experimenting with AI", body: "Began experimenting with AI — models, prompts, and workflows.", tag: "Experiment" },
    { year: "2025", title: "AI products & automation", body: "Started building AI-powered products and automation systems.", tag: "Build" },
    { year: "2025", title: "Toward AI engineering", body: "Increasingly focused on AI engineering as the core craft.", tag: "Direction" },
    { year: "Now", title: "Still becoming", body: "Current goal: become a strong AI / software engineer while continuously building real products.", tag: "Objective" },
  ],

  achievements: [
    { name: "Shipped real websites", body: "Multiple live, deployed websites for real businesses.", cat: "Shipped work" },
    { name: "Practical software projects", body: "Built working software beyond coursework.", cat: "Technical" },
    { name: "AI experimentation", body: "Hands-on with models, prompts, and AI workflows.", cat: "AI" },
    { name: "Real business projects", body: "Work delivered for actual businesses, not just demos.", cat: "Client work" },
    { name: "Learning AI engineering", body: "Deliberately building toward AI/software engineering depth.", cat: "Discipline" },
    { name: "Ideas → working products", body: "A consistent habit of turning ideas into things that run.", cat: "Founder" },
  ],

  socials: [
    { network: "GitHub", handle: "beastdrgo", url: "https://github.com/beastdrgo", purpose: "Code & projects", status: "active" },
    { network: "LinkedIn", handle: "mohammed-afzal-amosx", url: "https://www.linkedin.com/in/mohammed-afzal-amosx", purpose: "Professional profile", status: "active" },
    // Instagram, X, YouTube = TBD → intentionally omitted until URLs are provided.
  ],

  articles: [],

  // Systems / operating loop
  systems: {
    loop: [
      { no: "01", title: "LEARN", body: "Study the fundamentals of the problem before touching code. Understand the constraint, not just the ask." },
      { no: "02", title: "EXPERIMENT", body: "Prototype fast. Test the risky assumption first — the model, the API, the interaction — not the polish." },
      { no: "03", title: "BUILD", body: "Build the sharp edge: the part that actually creates the value. No decorating a weak core." },
      { no: "04", title: "TEST", body: "Real-browser QA, mobile behaviour, edge cases, and the actual end-user outcome. “It ran” means nothing." },
      { no: "05", title: "SHIP & IMPROVE", body: "Deploy it, watch how it's used, and iterate from real usage instead of opinions." },
    ],
  },

  founderTxt: [
    { h: "NAME", lines: ["Mohammed Afzal"] },
    { h: "CURRENT MODE", lines: ["BUILDING."] },
    { h: "WHO I AM", lines: ["I'm Mohammed Afzal.", "A Data Science student and AI-focused builder interested in software, AI systems, automation and digital products."] },
    { h: "WHAT I BUILD", lines: ["AI systems", "Web experiences", "Digital products", "Automation", "AI experiments"] },
    { h: "HOW I WORK", lines: ["Learn → Experiment → Build → Test → Ship → Improve"] },
    { h: "WHAT I'M EXPLORING", lines: ["AI Engineering", "LLMs", "RAG", "AI Agents", "Data Science", "Automation", "Product Building"] },
    { h: "WHAT MATTERS", lines: ["Build real things.", "Learn the fundamentals.", "Ship.", "Improve."] },
    { h: "CURRENT OBJECTIVE", lines: ["Become a strong AI / software engineer while continuing to build real products."] },
    { h: "CONTACT", lines: ["mohammedafzalxq@gmail.com", "8431983285", "https://afzalxq.me"] },
  ],

  dailyMotivation: [
    "BUILD SOMETHING.",
    "LEARN → BUILD → SHIP.",
    "ONE MORE ITERATION.",
    "STOP WAITING. START BUILDING.",
  ],

  wallpapers: [
    { id: "bahamas", name: "Bahamas", src: "assets/wallpapers/bahamas.jpg", mood: "day" },
    { id: "ocean", name: "Ocean", src: "assets/wallpapers/ocean.jpg", mood: "day" },
    { id: "newzealand", name: "New Zealand", src: "assets/wallpapers/newzealand.jpg", mood: "day" },
    { id: "switzerland", name: "Switzerland", src: "assets/wallpapers/switzerland.jpg", mood: "day" },
    { id: "valley", name: "Valley", src: "assets/wallpapers/valley.jpg", mood: "day" },
    { id: "sunset", name: "Sunset", src: "assets/wallpapers/sunset.jpg", mood: "evening" },
  ],

  themes: {
    default: "night",
    // day / night / dark handled in CSS via [data-theme]
  },

  legal: {
    copyrightOwner: "Mohammed Afzal",
    assetLicenses: ["Owner-supplied pixel-art character and wallpapers."],
    metricDisclaimer:
      "No performance metrics are published. Any future numbers will be labelled by verification status.",
  },
};

export default ownerProfile;
