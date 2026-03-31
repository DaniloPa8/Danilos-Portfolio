export type Tag = {
  name: string;
  highlight?: boolean;
};

export type Project = {
  id: string;
  type: string;
  number: string;
  title: string;
  description: string;
  tags: Tag[];
  featured?: boolean;
  apps?: string[];
};

export const UNIT_ECOSYSTEM: Project = {
  id: "unit-ecosystem",
  type: "Enterprise Suite",
  number: "Flagship",
  title: "UNIT Ecosystem",
  featured: true,
  description:
    "Comprehensive internal platform powering all Univerexport operations. Unified LDAP auth, shared React component library, and a central Apollo/GraphQL API with WebSocket subscriptions. Covers HR, Finance, Checklists, Shift Management, Warehouse, Quality Control, AI Chat, and more.",
  tags: [
    { name: "Next.js 13/14", highlight: true },
    { name: "GraphQL", highlight: true },
    { name: "Apollo", highlight: true },
    { name: "Oracle DB" },
    { name: "MariaDB" },
    { name: "Redis" },
    { name: "WebSockets" },
    { name: "LDAP" },
    { name: "Firebase" },
    { name: "Storybook" },
  ],
  apps: [
    "UNIT Dashboard",
    "UNIT Tickets",
    "UNIT Finance",
    "UNIT Quality Control",
    "UNIT Checklists",
    "UNIT Shift Management",
    "UNIT UNIPhotos",
    "UNIT Digital Requests",
    "UNIT Digital Business Cards",
    "UNIT DigitalSignage",
    "UNIT Meeting Manager",
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "unit-tickets",
    type: "Internal Tool",
    number: "Sub-project",
    title: "UNIT Tickets",
    description:
      "Complete intra-company ticketing system used across all sectors of Univerexport for communication and problem tracking. Teams raise, assign, and resolve tickets with full audit trails, status workflows, email notifications, and role-based access.",
    tags: [
      { name: "Next.js", highlight: true },
      { name: "GraphQL", highlight: true },
      { name: "Oracle DB" },
      { name: "Redux" },
      { name: "Firebase" },
    ],
  },
  {
    id: "uni-photos",
    type: "Internal Tool",
    number: "Sub-project",
    title: "UNIT UNIPhotos",
    description:
      "Supervisors and management issue manual and scheduled inspection tasks to store staff, requiring timestamped photo evidence as completion proof. Supports recurring inspection schedules, archiving, and CSV reporting.",
    tags: [
      { name: "Next.js", highlight: true },
      { name: "GraphQL", highlight: true },
      { name: "Sharp" },
      { name: "Firebase" },
      { name: "Chart.js" },
    ],
  },
  {
    id: "digital-requests",
    type: "Internal Tool",
    number: "Sub-project",
    title: "UNIT Digital Requests",
    description:
      "Structured request management portal replacing all paper-based workflows. Forms pre-filled from LDAP profile. Completed requests generate signed, print-ready PDFs in adherence with ISO standards. Each request requires approval from the relevant departmental agent and the submitter's supervisor.",
    tags: [
      { name: "Next.js 14", highlight: true },
      { name: "GraphQL", highlight: true },
      { name: "LDAP" },
      { name: "Puppeteer" },
      { name: "jsPDF" },
      { name: "Redux" },
    ],
  },
  {
    id: "digitalsignage",
    type: "UNIT Digital Signage",
    number: "#01",
    title: "DigitalSignage Manager",
    description:
      "Manages scheduled advertisements and announcements across company screens.",
    tags: [
      { name: "Next.js 14", highlight: true },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "Firebase" },
    ],
  },
  {
    id: "univerexport-corporate",
    type: "Corporate Website",
    number: "#02",
    title: "Univerexport Corporate",
    description:
      "The main corporate website for one of Serbia's largest retail chains. Built with a fully custom CMS backend covering news and blog management, promotional content, loyalty programme pages, company information, and all site content — giving the internal team complete editorial control.",
    tags: [
      { name: "Next.js 13", highlight: true },
      { name: "Prisma" },
      { name: "MySQL" },
      { name: "Redis" },
      { name: "CKEditor 5" },
      { name: "Google Maps" },
    ],
  },
  {
    id: "nova-karijera",
    type: "Careers Website",
    number: "#03",
    title: "Nova Karijera",
    description:
      "Enables job seekers to browse open positions and submit applications, while HR admins manage listings, review candidates, and publish company news through a dedicated custom CMS dashboard.",
    tags: [
      { name: "Next.js 13", highlight: true },
      { name: "Prisma" },
      { name: "MariaDB" },
      { name: "Redis" },
      { name: "react-pdf" },
    ],
  },
  {
    id: "obuke",
    type: "Corporate Training",
    number: "#04",
    title: "Obuke",
    description:
      "Multimedia course player, progress tracking, in-course tests, certifications, polls, manager dashboards, and training statistics. LDAP-integrated authentication.",
    tags: [
      { name: "Next.js 13", highlight: true },
      { name: "MySQL" },
      { name: "LDAP" },
      { name: "Prisma" },
      { name: "Chart.js" },
    ],
  },
  {
    id: "salesforce-connector",
    type: "Backend Integration",
    number: "#05",
    title: "Salesforce Connector",
    description:
      "Secure bridge between enterprise systems and Salesforce CRM. OAuth 2.0 flow, ticket & user synchronisation, rate limiting, and cron automation.",
    tags: [
      { name: "Node.js", highlight: true },
      { name: "TypeScript", highlight: true },
      { name: "Express" },
      { name: "Oracle DB" },
      { name: "OAuth 2.0" },
      { name: "Jest" },
    ],
  },
  {
    id: "quizapk",
    type: "Promotional Mobile Quiz",
    number: "#06",
    title: "QuizAPK",
    description:
      "Cross-platform promotional quiz app with multiple question types, offline SQLite storage, scoring, result export, and Android APK distribution on company devices.",
    tags: [
      { name: "React Native", highlight: true },
      { name: "Expo", highlight: true },
      { name: "TypeScript" },
      { name: "SQLite" },
    ],
  },
];
