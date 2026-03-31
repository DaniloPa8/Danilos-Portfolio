export type TechItem = {
  name: string;
  highlight?: boolean;
};

export type TechCategory = {
  label: string;
  items: TechItem[];
};

export const TECH_CATEGORIES: TechCategory[] = [
  {
    label: "Frontend",
    items: [
      { name: "Next.js", highlight: true },
      { name: "React", highlight: true },
      { name: "React Native", highlight: true },
      { name: "Redux Toolkit", highlight: true },
      { name: "TypeScript" },
      { name: "Expo" },
    ],
  },
  {
    label: "Backend & API",
    items: [
      { name: "GraphQL", highlight: true },
      { name: "Apollo Server", highlight: true },
      { name: "Express.js", highlight: true },
      { name: "Firebase", highlight: true },
      { name: "Node.js" },
      { name: "WebSockets" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "Oracle DB", highlight: true },
      { name: "MySQL" },
      { name: "MariaDB" },
      { name: "PostgreSQL" },
      { name: "SQLite" },
      { name: "Redis" },
    ],
  },
  {
    label: "Auth & Security",
    items: [
      { name: "JWT", highlight: true },
      { name: "OAuth 2.0", highlight: true },
      { name: "LDAP" },
      { name: "bcrypt" },
      { name: "iron-session" },
      { name: "Helmet" },
    ],
  },
  {
    label: "DevOps & Tooling",
    items: [
      { name: "Jenkins", highlight: true },
      { name: "PM2", highlight: true },
      { name: "Jest" },
    ],
  },
  {
    label: "UI & Media",
    items: [
      { name: "Storybook", highlight: true },
      { name: "CKEditor 5" },
      { name: "Chart.js" },
      { name: "Sharp" },
      { name: "jsPDF" },
    ],
  },
];
