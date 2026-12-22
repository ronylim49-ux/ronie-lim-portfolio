import type {
  NavItem,
  Profile,
  Project,
  SkillGroup,
  TimelineEntry,
} from "@/types/resume";

/* -------------------------------------------------------------------------- */
/*  Edit everything about you in this file — the whole site reads from here.  */
/* -------------------------------------------------------------------------- */

export const profile: Profile = {
  name: "Ronie James T. Lim",
  firstName: "Ronie James",
  lastName: "T. Lim",
  shortName: "Ronie Lim",
  initials: "RL",
  role: "Web Developer & BSIT Student",
  discipline: "Front-end development · Responsive UI · Small business systems",
  availability: "Open to OJT, internships & freelance web work",
  location: "Taguig City, Metro Manila",
  timeZone: "Asia/Manila",
  email: "lim374288@gmail.com",
  school: "The Fisher Valley College",
  degree: "BS Information Technology",
  resumeUrl: "Ronie_Lim_Resume.pdf",
  heroIntro:
    "I design and build responsive websites and practical small systems — from a coffee shop storefront with a working cart to a 15-tool productivity hub.",
  aboutParagraphs: [
    "I'm Ronie James T. Lim, an Information Technology student at The Fisher Valley College in Taguig. I build for the web with HTML, CSS and JavaScript, and I'm learning to pair that with VB.NET and SQL Server through systems projects.",
    "I started in the TVL track in senior high school, where I learned how much care goes into a good experience on the customer's side. When I moved into IT, that habit found a better outlet: interfaces. I like taking a real need — a café's menu and checkout, a teacher's attendance sheet, a library's borrowing flow — and turning it into something clear, quick and pleasant to use.",
  ],
  atAGlance: [
    { label: "Based in", value: "Taguig City, Metro Manila" },
    { label: "Studying", value: "BS Information Technology, The Fisher Valley College" },
    { label: "Focus", value: "Front-end development, responsive UI and small business systems" },
    { label: "Currently", value: "Deepening JavaScript and SQL while building new work" },
  ],
  principles: [
    {
      title: "Clarity before decoration",
      body: "If someone has to guess where to click or what a screen means, the design isn't finished yet.",
    },
    {
      title: "Details are the design",
      body: "Spacing, type, loading, empty states — the small things are what make a page feel complete.",
    },
    {
      title: "Ship, then sharpen",
      body: "A working draft teaches more than a perfect plan. I build early, test on real screens and keep refining.",
    },
  ],
};

export const navItems: NavItem[] = [
  { id: "about", label: "About", index: "01" },
  { id: "work", label: "Work", index: "02" },
  { id: "toolkit", label: "Toolkit", index: "03" },
  { id: "journey", label: "Journey", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];

export const tickerItems = [
  "HTML",
  "CSS",
  "JavaScript",
  "Responsive layouts",
  "VB.NET",
  "SQL Server",
  "UI design",
  "Git & GitHub",
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Front-end",
    index: "A",
    summary:
      "The part I enjoy most — turning a layout and an idea into something people can actually use.",
    skills: [
      {
        name: "HTML",
        level: "Core",
        note: "Semantic structure, forms and content that reads cleanly for both people and browsers.",
        usedIn: ["Brewmance", "Field Journal"],
      },
      {
        name: "CSS",
        level: "Core",
        note: "Responsive layouts with Grid and Flexbox, custom properties, transitions and small design systems.",
        usedIn: ["Brewmance", "AttendEase"],
      },
      {
        name: "JavaScript",
        level: "Core",
        note: "DOM, events, client-side state and localStorage — carts, filters, tabs, calculators and small apps.",
        usedIn: ["BrainPlay Hub", "Brewmance"],
      },
      {
        name: "Responsive layouts",
        level: "Core",
        note: "Mobile-first thinking, fluid type and layouts that hold together from a phone to a wide desktop.",
        usedIn: ["Every project"],
      },
      {
        name: "UI design & prototyping",
        level: "Working",
        note: "Wireframes, type and colour choices, and quick prototypes before writing the interface.",
        usedIn: ["Brewmance", "AttendEase"],
      },
    ],
  },
  {
    id: "systems",
    label: "Programming & data",
    index: "B",
    summary:
      "Coursework and a library system project taught me to look past the screen — at tables, records and workflows.",
    skills: [
      {
        name: "VB.NET",
        level: "Working",
        note: "Windows Forms interfaces and event-driven logic for desktop systems.",
        usedIn: ["TFVC LibCore"],
      },
      {
        name: "SQL Server",
        level: "Working",
        note: "Relational tables, keys, relationships and queries using SQL Server Management Studio.",
        usedIn: ["TFVC LibCore"],
      },
      {
        name: "MySQL",
        level: "Familiar",
        note: "Basic database setup, tables and queries — still building depth here.",
        usedIn: ["Coursework"],
      },
    ],
  },
  {
    id: "craft",
    label: "Tools & practice",
    index: "C",
    summary:
      "How the work gets planned, written, versioned and handed over to someone else.",
    skills: [
      {
        name: "Git & GitHub",
        level: "Working",
        note: "Commits, branches and a tidy history so projects stay easy to follow.",
        usedIn: ["Project archives"],
      },
      {
        name: "VS Code",
        level: "Core",
        note: "Daily editor for HTML, CSS, JavaScript and quick experiments.",
        usedIn: ["Front-end work"],
      },
      {
        name: "Visual Studio & SSMS",
        level: "Working",
        note: "Building VB.NET forms and managing SQL Server databases.",
        usedIn: ["TFVC LibCore"],
      },
      {
        name: "Documentation",
        level: "Working",
        note: "Short reports and source notes so a project can be picked up by someone else.",
        usedIn: ["BrainPlay Hub"],
      },
    ],
  },
];

export const tools = [
  "VS Code",
  "Visual Studio",
  "SQL Server Management Studio",
  "Git",
  "GitHub",
];

export const strengths = [
  "Creative thinking",
  "Adaptability",
  "Problem-solving",
  "Team collaboration",
  "Time management",
  "Attention to detail",
];

export const projects: Project[] = [
  {
    id: "brewmance",
    index: "01",
    title: "Brewmance",
    tagline: "Coffee shop storefront & ordering flow",
    category: "Web · E-commerce",
    year: "2026",
    role: "Design & front-end",
    status: "Completed",
    accent: "#8a5a36",
    summary:
      "A full storefront for a local coffee shop — an animated landing page, filterable menu, persistent cart and a checkout flow that feels like the café itself.",
    cover: "images/work/brewmance.webp",
    coverAlt: "Brewmance home page with a full-bleed café interior and welcome headline",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    stats: [
      { value: "23", label: "menu items" },
      { value: "10", label: "pages & flows" },
      { value: "3", label: "voucher rules" },
    ],
    context:
      "Brewmance is a café brand that needed more than a social page. The goal was a proper home on the web where regulars could browse the menu, build an order and check out without friction — while the visual identity stayed warm and inviting.",
    built:
      "I designed and built the front-end: a cinematic home page, a catalogue-style menu with search and categories, and a cart drawer that follows the customer from page to page into checkout, sign-in and sign-up screens.",
    details: [
      "Catalogue-style menu: search, category tabs, product detail panels and stock states across 23 items.",
      "A persistent cart saved to localStorage, with three voucher rules (percentage and fixed discounts) and Cash on Pickup, GCash or Card as payment options.",
      "One visual language across ten pages — warm neutrals, serif display type, soft imagery and a dark theme that carries through the whole site.",
      "Feedback at every step: toasts, order summaries and empty states, so the interface always says what just happened.",
    ],
    gallery: [
      {
        src: "images/work/brewmance-menu.webp",
        alt: "Brewmance menu page with search bar, category tabs and an iced coffee illustration",
        caption: "Menu — search, category filters and product details for 23 items.",
      },
    ],
    note: "Order, account and checkout states run entirely in the browser — no live payment gateway is connected.",
  },
  {
    id: "brainplay",
    index: "02",
    title: "BrainPlay Hub",
    tagline: "Fifteen small tools, one shared workspace",
    category: "Web app · Productivity",
    year: "2025 – 2026",
    role: "Design & development",
    status: "Completed",
    accent: "#2d7f85",
    summary:
      "A single directory for 15 everyday tools — clock, calendar, calculator, attendance and more — built on one shared runtime so every app feels like part of the same product.",
    cover: "images/work/brainplay.webp",
    coverAlt: "BrainPlay Hub application directory showing cards for 15 tools",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    stats: [
      { value: "15", label: "working apps" },
      { value: "1", label: "shared runtime" },
      { value: "15", label: "documentation sets" },
    ],
    context:
      "Practising JavaScript one small build at a time led to a bigger question: what if all those exercises lived in one place and felt like a real product instead of a folder of demos?",
    built:
      "BrainPlay Hub gathers fifteen utilities behind a single directory: Digital Clock, Calendar, Calculator, To-Do List, Attendance Monitor, Grade Calculator, Password Generator, Quiz Application, Number Converter, Simple Voting, Morse Translator, Spin the Wheel, Tournament Bracket, Set Operations and a Logic Gate Lab.",
    details: [
      "One shared runtime: each tool plugs into a common shell, so layout, navigation and data handling stay consistent.",
      "Local-first state: tasks, votes, attendance records, quiz progress and preferences persist in the browser.",
      "Built-in reference: every app has its own entry page, source page and a short printable write-up explaining how it works.",
      "A directory that stays readable as the set grows — numbered, colour-coded and easy to scan.",
    ],
    gallery: [],
  },
  {
    id: "greenhell",
    index: "03",
    title: "Green Hell Field Journal",
    tagline: "An interactive survival companion for the Amazon",
    category: "Web · Editorial",
    year: "2026",
    role: "Design & front-end",
    status: "Completed",
    accent: "#b88a3e",
    summary:
      "A content-heavy field guide for the game Green Hell, laid out like a survivor's notebook — 58 recipes, camp blueprints, checklists and a crafting calculator.",
    cover: "images/work/greenhell.webp",
    coverAlt: "Green Hell Field Journal hero with a dark green background, taped polaroid photos and a survival note",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    stats: [
      { value: "58", label: "recipes" },
      { value: "10", label: "camp blueprints" },
      { value: "19", label: "field plates" },
    ],
    context:
      "Most game guides work like an encyclopedia: complete, but tiring to read. The idea here was different — turn the same survival knowledge into something that feels like a field notebook a player would actually carry into the Amazon.",
    built:
      "An editorial single-page guide with its own voice and art direction: a first-day checklist, camp blueprints, a recipe index, ailment cures, foraging notes, a danger bestiary and a closing set of rules to survive by.",
    details: [
      "Notebook art direction: ruled paper, taped polaroids, hand-drawn plates, stamps and three typefaces working as one system.",
      "An interactive first-day checklist with progress saved in localStorage, plus a material calculator for planning what to gather.",
      "A dense content architecture — 58 recipes, 10 blueprints, 10 ailments and 19 field plates — kept scannable with numbered sections.",
      "Considered long-read rhythm: hero moments, notes and plates alternate so the page never feels like a wall of tables.",
    ],
    gallery: [
      {
        src: "images/work/greenhell-mid.webp",
        alt: "Green Hell Field Journal first-day checklist next to an illustrated survival plate",
        caption: "First-day checklist and illustrated plates — progress saves as you go.",
      },
    ],
  },
  {
    id: "attendance",
    index: "04",
    title: "AttendEase",
    tagline: "Attendance monitoring for schools",
    category: "Web app · Dashboard",
    year: "2026",
    role: "Design & development",
    status: "Completed",
    accent: "#4b52c4",
    summary:
      "A calm attendance workspace for teachers — one-tap roll call, automatic rates, a weekly overview and alerts for students who need a follow-up.",
    cover: "images/work/attendance.webp",
    coverAlt: "AttendEase dashboard with attendance metrics, a weekly bar chart and a donut summary",
    stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
    stats: [
      { value: "4", label: "attendance states" },
      { value: "5", label: "connected views" },
      { value: "CSV", label: "record exports" },
    ],
    context:
      "Roll call on paper is slow to fill in and even slower to make sense of later. AttendEase turns the daily check-in into a few clicks and then does the counting for you.",
    built:
      "A complete client-side app with five connected views: a dashboard, student roster, daily attendance, records and reports. Sample students come seeded so the whole workflow can be tested end to end.",
    details: [
      "One-tap statuses — Present, Absent, Late or Excused — saved automatically per student, per date.",
      "A dashboard with live attendance rate, weekly bar chart, donut summary and a list of students who need attention.",
      "Roster management for adding, editing and removing students, plus records and reports that export to CSV.",
      "Everything persists in localStorage, so a refresh never loses the day's work.",
    ],
    gallery: [
      {
        src: "images/work/attendance-2.webp",
        alt: "AttendEase daily check-in screen with a roster of students and status buttons",
        caption: "Daily check-in — statuses save automatically as you go.",
      },
    ],
  },
  {
    id: "libcore",
    index: "05",
    title: "TFVC LibCore",
    tagline: "Library management system — system design",
    category: "Systems · Concept",
    year: "2025 – 2026",
    role: "Systems & database design",
    status: "In development",
    accent: "#7fae8c",
    summary:
      "A library management concept for The Fisher Valley College — catalogue, members, borrowing, returns, fines and reservations, designed around VB.NET, Windows Forms and SQL Server.",
    cover: null,
    coverAlt: "",
    stack: ["VB.NET", "Windows Forms", "SQL Server", "SSMS"],
    stats: [
      { value: "5", label: "core modules" },
      { value: "6", label: "data entities" },
      { value: "SQL", label: "relational design" },
    ],
    context:
      "School libraries often run on spreadsheets and logbooks, where one missing entry can mean a lost book or an unfair fine. LibCore is a concept for bringing the whole circulation desk into one Windows application.",
    built:
      "I mapped the daily work of a library into five modules and the records they depend on, then started building the interface and database layer in VB.NET and SQL Server.",
    details: [
      "Catalogue — books, copies, authors and categories, with availability visible at a glance.",
      "Members — student and faculty records with borrowing limits and history.",
      "Circulation — borrow, return and renew, with due dates tracked per copy.",
      "Fines & reservations — late fees derived from return dates, and a queue for titles that are already out.",
      "Relational data — normalized tables for books, copies, members, loans, fines and reservations.",
    ],
    gallery: [],
    note: "This one is a system design and in-progress build; the module map below is the working blueprint.",
  },
];

export const timeline: TimelineEntry[] = [
  {
    id: "bsit",
    period: "Present",
    kind: "Degree",
    title: "BS Information Technology",
    org: "The Fisher Valley College",
    location: "Taguig City",
    body: "Building foundations in programming, databases and systems analysis — and applying them right away through TFVC LibCore and new web projects.",
    tags: ["VB.NET", "SQL Server", "Systems"],
  },
  {
    id: "shipping",
    period: "2026",
    kind: "Practice",
    title: "From single pages to full products",
    org: "Self-directed projects",
    body: "Moved from one-off pages to complete interfaces: Brewmance, a storefront with cart and checkout, and the Green Hell Field Journal, a dense interactive guide.",
    tags: ["Brewmance", "Field Journal", "AttendEase"],
  },
  {
    id: "brainplay",
    period: "2025 – 2026",
    kind: "Practice",
    title: "BrainPlay Hub",
    org: "Personal project",
    body: "Brought fifteen small JavaScript tools into one consistent hub, with a shared runtime and documentation for every app.",
    tags: ["JavaScript", "Architecture", "Consistency"],
  },
  {
    id: "shs",
    period: "Senior High School",
    kind: "School",
    title: "TVL — Home Economics",
    org: "Monlimar Development Academy",
    location: "Taguig City",
    body: "Completed the TVL track with Food and Beverage Services (NC II) units and a general average of 93. This is where I learned how much detail goes into a good experience for other people.",
    tags: ["General average: 93", "NC II units"],
  },
];

export const extras = [
  { label: "Languages", value: "Filipino, English" },
  { label: "Currently learning", value: "Deeper JavaScript, SQL and database design" },
  { label: "Interests", value: "UI design, editorial layouts, systems thinking" },
];

export const projectById = (id: string | null | undefined) =>
  projects.find((project) => project.id === id);
