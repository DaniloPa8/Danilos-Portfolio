export type Course = {
  provider: string;
  title: string;
  meta: string;
};

export const COURSES: Course[] = [
  { provider: "Udemy · 2021", title: "JavaScript: From Zero to Expert",    meta: "69 hours — JS fundamentals to advanced patterns" },
  { provider: "Udemy · 2021", title: "React — The Complete Guide",          meta: "48 hours — Hooks, React Router, Redux" },
  { provider: "Udemy · 2022", title: "Node.js, Express & MongoDB Bootcamp", meta: "48 hours — Full backend stack" },
  { provider: "Udemy · 2022", title: "Understanding TypeScript",            meta: "15 hours — by Maximilian Schwarzmüller" },
  { provider: "IPMA · 2021",  title: "IPMA Project Management Certificate", meta: "International Project Management Association" },
];
