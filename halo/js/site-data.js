/* Halo: all your content lives in this one file.
   Edit the text between the quotes, save, and refresh the page. */

const BRAND = {
  name: "Halo",
  tagline: "The calm project hub for small teams",
  email: "hello@halo.app",
  salesEmail: "sales@halo.app",
  signupUrl: "signup.html",        // where "Start free trial" buttons go (your app's sign-up page)
  trialDays: 14
};

/* Prices. CURRENCY can be "USD", "INR", "EUR", "GBP"...
   YEARLY_DISCOUNT is shown on the switch (e.g. "Save 20%"). */
const CURRENCY = "USD";
const YEARLY_DISCOUNT = "Save 20%";

const PLANS = [
  {
    name: "Starter", monthly: 0, yearly: 0, priceNote: "Free forever",
    text: "For freelancers and tiny teams getting organised.",
    cta: "Start for free", features: ["Up to 3 users", "5 active projects", "Tasks, boards and lists", "1 GB file storage", "Community support"]
  },
  {
    name: "Team", monthly: 12, yearly: 10, priceNote: "per user / month", popular: true,
    text: "Everything a growing team needs to ship on time.",
    cta: "Start free trial", features: ["Unlimited projects", "Time tracking and reports", "Client portal and inbox", "Docs and wikis", "100 GB storage", "Email support"]
  },
  {
    name: "Business", monthly: 24, yearly: 19, priceNote: "per user / month",
    text: "Advanced controls for agencies and larger teams.",
    cta: "Start free trial", features: ["Everything in Team", "Invoices and budgets", "Custom roles and permissions", "SSO and audit log", "Unlimited storage", "Priority support"]
  }
];

/* Plan comparison table (pricing page). Use true / false or a short text for each plan, in the same order as PLANS. */
const COMPARE = [
  { group: "Projects" },
  { label: "Active projects", values: ["5", "Unlimited", "Unlimited"] },
  { label: "Boards, lists and timelines", values: [true, true, true] },
  { label: "Recurring tasks", values: [false, true, true] },
  { label: "Docs and wikis", values: [false, true, true] },
  { group: "Clients and money" },
  { label: "Client portal", values: [false, true, true] },
  { label: "Time tracking", values: [false, true, true] },
  { label: "Invoices and budgets", values: [false, false, true] },
  { group: "Security and support" },
  { label: "Two-factor sign-in", values: [true, true, true] },
  { label: "SSO (Google, Microsoft, Okta)", values: [false, false, true] },
  { label: "Audit log", values: [false, false, true] },
  { label: "Support", values: ["Community", "Email", "Priority"] }
];

/* Company names in the "trusted by" strip */
const LOGOS = ["Northwind", "Lumio", "Pinecone", "Arcadia", "Kestrel", "Bluebird"];

/* Features. icon can be: board, clock, chat, chart, doc, lock, bolt, globe */
const FEATURES = [
  { icon: "board", title: "Boards, lists and timelines", text: "See every project the way you like to work, and switch views in one click." },
  { icon: "clock", title: "Built-in time tracking", text: "Start a timer on any task. Timesheets and billable hours fill themselves in." },
  { icon: "chat", title: "Client portal", text: "Share progress, files and approvals with clients without endless email threads." },
  { icon: "chart", title: "Reports that make sense", text: "Workload, budgets and on-time rates on one page, updated live." },
  { icon: "doc", title: "Docs next to the work", text: "Briefs, meeting notes and wikis live beside the tasks they describe." },
  { icon: "bolt", title: "Automations", text: "Move cards, assign people and send reminders automatically, no code needed." },
  { icon: "lock", title: "Secure by default", text: "Two-factor sign-in, encrypted data and daily backups on every plan." },
  { icon: "globe", title: "Works everywhere", text: "Web, desktop and mobile apps that stay in sync, even offline." }
];

/* Big feature sections (home and features pages): image on one side, text on the other */
const SHOWCASE = [
  { label: "Plan", title: "Every project, clear at a glance", text: "Boards, lists and timelines show who is doing what, and what is next. Drag a card and the whole team sees it instantly.", points: ["Custom stages for each project", "Due dates, priorities and checklists", "Templates for repeat projects"], img: "images/app-board.svg" },
  { label: "Measure", title: "Know where the time goes", text: "Track hours as you work and see live reports on workload, budgets and deadlines. No spreadsheets, no guessing.", points: ["One-click timers on any task", "Billable and non-billable hours", "Export to CSV or your invoicing tool"], img: "images/app-reports.svg" },
  { label: "Share", title: "Keep clients happy and in the loop", text: "Give each client a private portal with progress, files and a shared inbox. They approve work in one click.", points: ["Branded client portal", "Approvals and feedback on files", "Email notifications clients can reply to"], img: "images/app-inbox.svg" }
];

const STEPS = [
  { title: "Create your workspace", text: "Sign up in 30 seconds. No credit card needed." },
  { title: "Import or start fresh", text: "Bring projects from Trello, Asana or a spreadsheet, or use a template." },
  { title: "Invite your team", text: "Add teammates and clients, and get to work." }
];

const TESTIMONIALS = [
  { quote: "We replaced four tools with Halo. Our Monday meeting went from an hour to fifteen minutes.", name: "Priya Nair", role: "Operations lead, Lumio", color: "#0e9f6e" },
  { quote: "The client portal alone paid for itself. Approvals that took a week now take a day.", name: "Marcus Bell", role: "Founder, Kestrel Studio", color: "#6b7cff" },
  { quote: "Finally a project tool the whole team actually opens. Simple, fast and nicely designed.", name: "Sofia Romero", role: "Head of design, Arcadia", color: "#f0794a" }
];

const FAQ = [
  { q: "Is there really a free plan?", a: "Yes. Starter is free forever for up to 3 users and 5 projects. Upgrade only when you need more." },
  { q: "How does the free trial work?", a: "Team and Business come with a 14-day free trial. No credit card needed, and you can cancel any time." },
  { q: "Can I change plans later?", a: "Of course. Upgrade, downgrade or cancel from your settings. We'll adjust your bill automatically." },
  { q: "Can I import my data from another tool?", a: "Yes. Halo imports from Trello, Asana, Jira and CSV files in a few clicks." },
  { q: "Is my data safe?", a: "Your data is encrypted in transit and at rest, backed up daily and stored in secure data centres." },
  { q: "Do you offer discounts for non-profits and students?", a: "Yes, 50% off any paid plan. Email us from your school or organisation address." }
];

/* About page */
const STATS = [
  { value: "12,000+", label: "teams use Halo" },
  { value: "48", label: "countries" },
  { value: "4.9/5", label: "average rating" },
  { value: "99.99%", label: "uptime last year" }
];
const TEAM = [
  { name: "Alex Kim", role: "Co-founder & CEO", color: "#0e9f6e" },
  { name: "Jordan Shaw", role: "Co-founder & CTO", color: "#6b7cff" },
  { name: "Maria Ruiz", role: "Head of product", color: "#f0794a" },
  { name: "Sam Okoro", role: "Head of design", color: "#334155" }
];
const VALUES = [
  { title: "Calm over busy", text: "Software should lower stress, not add notifications." },
  { title: "Small on purpose", text: "Every feature earns its place. We say no a lot." },
  { title: "Customers first", text: "Real people answer support, usually within hours." }
];
