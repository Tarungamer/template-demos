/* Lumen: all your content lives in this one file.
   Edit the text between the quotes, save, and refresh the page. */

const PROFILE = {
  name: "Maya Laurent",
  role: "Product designer & front-end developer",
  location: "Lisbon, Portugal",
  email: "hello@mayalaurent.com",
  phone: "+351 912 345 678",
  available: true,                       // false hides the "Available for work" badge
  availableText: "Available for new projects from February",
  intro: "I design and build calm, useful digital products for startups and studios. Ten years in, I still care most about the small details people feel but never notice.",
  resumePdf: "",                         // e.g. "files/maya-laurent-cv.pdf". Leave empty to use Print / Save as PDF
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/" },
    { label: "Dribbble", url: "https://dribbble.com/" },
    { label: "GitHub", url: "https://github.com/" },
    { label: "Instagram", url: "https://www.instagram.com/" }
  ]
};

/* Numbers shown on the home page */
const STATS = [
  { value: "10+", label: "years designing products" },
  { value: "60", label: "projects shipped" },
  { value: "24", label: "happy clients" },
  { value: "3", label: "design awards" }
];

/* Services on the home page */
const SERVICES = [
  { title: "Product design", text: "Research, flows, wireframes and polished UI for web and mobile apps, tested with real users." },
  { title: "Web development", text: "Fast, accessible websites and front-ends in HTML, CSS, JavaScript and React." },
  { title: "Brand identity", text: "Logos, colour, type and the guidelines that keep a young brand consistent as it grows." }
];

/* Projects. Each one gets its own case-study page automatically (project.html?id=...).
   featured: true shows it on the home page. tags are used for the filters on the Work page. */
const PROJECTS = [
  {
    id: "fern-banking", title: "Fern", subtitle: "A savings app that makes money feel calm",
    client: "Fern Financial", year: 2026, tags: ["Product design", "Mobile"], featured: true,
    cover: "images/work-1.svg", role: "Lead product designer", duration: "5 months",
    tools: ["Figma", "Maze", "Lottie"],
    summary: "Redesigning a savings app for first-time savers, from onboarding to monthly goals.",
    challenge: "Fern's users opened the app, saw a wall of numbers and left. Only 18% of new sign-ups set up a savings goal in their first week.",
    approach: "We interviewed 22 users, mapped where they dropped off and rebuilt onboarding around a single question: what are you saving for? Balances became progress, and every screen got one clear next step.",
    result: "The new app launched in April. Goal set-up in week one more than tripled and the app now holds a 4.8 rating on the App Store.",
    metrics: [{ value: "3.4×", label: "more goals set in week one" }, { value: "4.8★", label: "App Store rating" }, { value: "−41%", label: "support tickets" }],
    gallery: ["images/work-1.svg", "images/work-2.svg"]
  },
  {
    id: "northwind-analytics", title: "Northwind", subtitle: "Analytics that a whole team can read",
    client: "Northwind Logistics", year: 2025, tags: ["Product design", "Web app"], featured: true,
    cover: "images/work-2.svg", role: "Product designer", duration: "4 months",
    tools: ["Figma", "React", "D3"],
    summary: "A shipping dashboard that turns 40 reports into one morning view.",
    challenge: "Managers exported data to spreadsheets every morning because the old dashboard was too slow and too dense to read.",
    approach: "I ran a week of shadowing, cut the dashboard to the six numbers people checked daily, and built a reusable chart kit with the engineering team.",
    result: "Daily active use rose from 30% to 85% of managers, and the spreadsheet exports stopped.",
    metrics: [{ value: "85%", label: "of managers use it daily" }, { value: "40→1", label: "reports replaced" }, { value: "2.1s", label: "load time" }],
    gallery: ["images/work-2.svg", "images/work-6.svg"]
  },
  {
    id: "solace-brand", title: "Solace", subtitle: "A warm identity for a sleep studio",
    client: "Solace Sleep Co.", year: 2025, tags: ["Branding"], featured: true,
    cover: "images/work-3.svg", role: "Brand designer", duration: "8 weeks",
    tools: ["Illustrator", "Figma"],
    summary: "Name, logo, colour and packaging for a new sleep-wellness brand.",
    challenge: "Solace was launching into a crowded market of pastel, look-alike wellness brands.",
    approach: "We built the identity around a sunrise mark and a bold vermilion, with a soft serif for warmth and a clear grid for packaging.",
    result: "The brand launched in 120 stores and was featured in two design annuals.",
    metrics: [{ value: "120", label: "stores at launch" }, { value: "2", label: "design awards" }, { value: "8 wks", label: "from brief to launch" }],
    gallery: ["images/work-3.svg", "images/work-4.svg"]
  },
  {
    id: "form-field", title: "Form/Field", subtitle: "Posters and site for a design festival",
    client: "Form/Field Festival", year: 2024, tags: ["Branding", "Web"], featured: true,
    cover: "images/work-4.svg", role: "Designer & developer", duration: "10 weeks",
    tools: ["Figma", "Astro", "GSAP"],
    summary: "A bold visual system for a week-long festival, from posters to the ticketing site.",
    challenge: "The festival needed one look that worked on billboards, tickets and phones, with almost no budget.",
    approach: "A simple kit of three shapes and three colours that anyone on the team could rearrange, plus a lightweight website.",
    result: "Ticket sales were up 60% on the year before and the site loaded in under a second on 4G.",
    metrics: [{ value: "+60%", label: "ticket sales" }, { value: "0.9s", label: "load on 4G" }, { value: "40+", label: "poster variations" }],
    gallery: ["images/work-4.svg", "images/work-3.svg"]
  },
  {
    id: "verde-store", title: "Verde", subtitle: "An online store for a plant shop",
    client: "Verde Plants", year: 2024, tags: ["Web", "E-commerce"], featured: false,
    cover: "images/work-5.svg", role: "Designer & developer", duration: "6 weeks",
    tools: ["Figma", "Shopify", "Liquid"],
    summary: "A Shopify store that sells plants with care guides built into every page.",
    challenge: "Customers returned plants because they didn't know how to look after them.",
    approach: "We added care levels, light needs and a short guide to every product, and filters to shop by room and skill.",
    result: "Returns fell by a third and the average order grew by 22%.",
    metrics: [{ value: "−33%", label: "returns" }, { value: "+22%", label: "average order" }, { value: "6 wks", label: "to launch" }],
    gallery: ["images/work-5.svg", "images/work-1.svg"]
  },
  {
    id: "atlas-icons", title: "Atlas Icons", subtitle: "A 300-icon system for a travel app",
    client: "Atlas Travel", year: 2023, tags: ["Branding", "Product design"], featured: false,
    cover: "images/work-6.svg", role: "Icon designer", duration: "3 months",
    tools: ["Figma", "SVGO"],
    summary: "A consistent, friendly icon family delivered as a Figma library and SVG sprite.",
    challenge: "The app mixed icons from five different sets, and it showed.",
    approach: "I set a 24px grid, two stroke weights and rounded corners, then redrew every icon and shipped them with naming rules.",
    result: "One library now serves iOS, Android and web, and new icons take hours instead of days.",
    metrics: [{ value: "300", label: "icons" }, { value: "3", label: "platforms" }, { value: "1", label: "source of truth" }],
    gallery: ["images/work-6.svg", "images/work-2.svg"]
  }
];

/* Resume page */
const EXPERIENCE = [
  { role: "Senior product designer", org: "Fern Financial", place: "Remote", from: "2024", to: "Now", text: "Lead designer for the savings app and design system. Mentor two junior designers." },
  { role: "Product designer", org: "Northwind Logistics", place: "Lisbon", from: "2021", to: "2024", text: "Designed internal tools and analytics used by 1,200 staff. Built the chart component library." },
  { role: "Designer & developer", org: "Studio Ola", place: "Porto", from: "2018", to: "2021", text: "Brand identities and websites for 20+ small businesses and cultural clients." },
  { role: "Junior web designer", org: "Pixelhaus", place: "Berlin", from: "2016", to: "2018", text: "Landing pages, email templates and front-end builds for agency clients." }
];
const EDUCATION = [
  { role: "MA Interaction Design", org: "University of Lisbon", from: "2014", to: "2016" },
  { role: "BA Graphic Design", org: "ESAD Porto", from: "2011", to: "2014" }
];
const SKILLS = [
  { group: "Design", items: ["User research", "Wireframing", "UI design", "Prototyping", "Design systems", "Branding"] },
  { group: "Development", items: ["HTML & CSS", "JavaScript", "React", "Accessibility", "Shopify"] },
  { group: "Tools", items: ["Figma", "Adobe CC", "Framer", "Maze", "Git", "Notion"] },
  { group: "Languages", items: ["English", "Portuguese", "French"] }
];

const TESTIMONIALS = [
  { quote: "Maya turned a confusing product into one our customers actually enjoy. She's the rare designer who can also ship the code.", name: "Daniel Okafor", role: "CEO, Fern Financial" },
  { quote: "Calm, fast and always two steps ahead. The festival identity is still the best work we've ever commissioned.", name: "Inês Moreira", role: "Director, Form/Field" },
  { quote: "Clear communication, sharp ideas and no drama. We've hired her three times now.", name: "Tom Becker", role: "Founder, Verde Plants" }
];
