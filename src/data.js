/*
 * Language-neutral portfolio data (source: Loqman_Makouri_CV.pdf).
 * Everything a visitor reads as prose lives in src/i18n/*.json, keyed by the
 * ids below. This file only holds ids, dates, links and technology names.
 */

export const INFO = {
  name: "Loqman Makouri",
  initials: "LM",
  email: "loqmanmakouri66@gmail.com",
  phone: "+212 6 13 15 81 22",
  github: "https://github.com/Loqmanmk",
  githubHandle: "Loqmanmk",
  linkedin: "https://www.linkedin.com/in/loqman-makouri-11871138b",
  linkedinHandle: "loqman-makouri",
  photo: "/me_pro.png",
  /* PFE internship: 4–6 months starting February 2027 */
  availableFrom: "2027-02",
};

/* Languages offered in the navbar dropdown (labels are endonyms on purpose). */
export const UI_LANGUAGES = [
  { code: "en", label: "English", dir: "ltr" },
  { code: "fr", label: "Français", dir: "ltr" },
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "de", label: "Deutsch", dir: "ltr" },
  { code: "es", label: "Español", dir: "ltr" },
];

/* Newest first. Text: experience.items.<id>.* */
export const EXPERIENCES = [
  {
    id: "atis",
    start: "2026-08",
    end: "2026-09",
    stack: ["React Native", "TypeScript", "AsyncStorage", "FormData", "Express.js", "MySQL", "REST API"],
  },
  {
    id: "chu",
    start: "2025-07",
    end: "2025-09",
    stack: ["Laravel 10", "React 18", "MySQL 8", "JWT", "REST API", "GitHub Actions"],
  },
  {
    id: "drs",
    start: "2024-03",
    end: "2024-04",
    stack: ["Laravel 10", "Angular 15", "SQL", "Redis"],
  },
];

/* Text: projects.items.<id>.*  —  categories drive the filter bar. */
export const PROJECTS = [
  {
    id: "committed",
    type: "academic",
    categories: ["ai", "fullstack"],
    stack: ["React 18", "Vite", "Tailwind CSS", "Spring Boot 3.4", "Symfony 7", "PostgreSQL 16", "Python 3.11", "Flask", "Redis 7", "WebSockets", "Docker", "Nginx", "CI/CD"],
  },
  {
    id: "pathfinder",
    type: "academic",
    categories: ["ai", "fullstack"],
    stack: ["Python 3.11", "Scikit-learn", "Pandas", "NumPy", "FastAPI", "Flask", "React 18", "MySQL 8", "Docker"],
  },
  {
    id: "eheichathub",
    type: "academic",
    categories: ["fullstack"],
    stack: ["PHP 8", "JavaScript ES6", "AJAX", "WebSockets", "MySQL 8", "Tailwind CSS", "HTML", "CSS3", "Git"],
  },
  {
    id: "fieldapp",
    type: "internship",
    experience: "atis",
    categories: ["mobile", "internship"],
    stack: ["React Native", "TypeScript", "AsyncStorage", "Express.js", "MySQL", "REST API"],
  },
  {
    id: "medtrack",
    type: "internship",
    experience: "chu",
    categories: ["fullstack", "internship"],
    stack: ["Laravel 10", "React 18", "MySQL 8", "JWT", "REST API", "GitHub Actions"],
  },
  {
    id: "leave",
    type: "internship",
    experience: "drs",
    categories: ["fullstack", "internship"],
    stack: ["Laravel 10", "Angular 15", "Redis", "SQL"],
  },
];

export const PROJECT_FILTERS = ["all", "ai", "fullstack", "mobile", "internship"];

/* Total projects built over 5 years (school, personal, internships, hackathons).
   Shown as "30+" in the hero and as "+N other projects" under the cards. */
export const TOTAL_PROJECTS = 30;

/*
 * Skill groups. Items starting with "@" are generic terms translated via
 * skills.terms.<key>; everything else is a technology name shown as-is.
 */
export const SKILL_GROUPS = [
  {
    id: "ai",
    items: ["Python", "Scikit-learn", "Pandas", "NumPy", "@cnn", "@pca", "@advancedMl", "@deepLearning", "@computerVision", "@nlp", "@llms"],
  },
  {
    id: "frontend",
    items: ["React.js", "React Native", "Angular", "TypeScript", "JavaScript (ES6)", "HTML", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    id: "backend",
    items: ["Laravel", "Symfony", "Spring Boot", "FastAPI", "Flask", "ASP.NET Core", "PHP", "Java", "REST API"],
  },
  {
    id: "data",
    items: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "Redis"],
  },
  {
    id: "devops",
    items: ["Docker", "GitHub Actions", "CI/CD", "Jenkins", "AWS (EC2, S3, RDS, Lambda)", "Nginx", "Linux Ubuntu", "Prometheus", "Grafana", "SonarQube", "Ansible"],
  },
  {
    id: "automation",
    items: ["n8n", "Bash", "@workflowAutomation"],
  },
  {
    id: "security",
    items: ["TCP/UDP", "VLAN", "Wireshark", "JWT", "@encryption"],
  },
  {
    id: "systems",
    items: ["C", "C++", "C# (.NET)", "@parallelProgramming", "@iot"],
  },
  {
    id: "tools",
    items: ["Git", "GitHub", "GitLab", "JSON", "Scrum", "Agile", "Jira"],
  },
  {
    id: "architecture",
    items: ["@solid", "@mvc", "@microservices", "@oop", "@designPatterns", "Clean Code", "@unitTesting"],
  },
];

/* Text: education.items.<id>.* */
export const EDUCATION = [
  { id: "eheim", start: "2024", end: "2027", current: true },
  { id: "ofppt", start: "2022", end: "2024" },
  { id: "isly", start: "2021", end: "2022" },
];

/* Course titles and issuers are proper names, so they stay untranslated. */
export const CERTIFICATIONS = [
  {
    id: "ibmCv",
    name: "Introduction to Computer Vision and Image Processing",
    issuer: "IBM · Coursera",
    inProgress: true,
  },
  {
    id: "supervisedMl",
    name: "Supervised Machine Learning: Regression and Classification",
    issuer: "DeepLearning.AI & Stanford University · Coursera",
    inProgress: true,
  },
];

export const HACKATHON = { id: "miathon", date: "2023-06" };

/* Spoken languages. Names/levels: languages.names / languages.levels. */
export const SPOKEN_LANGUAGES = [
  { code: "ar", level: "native", value: 100 },
  { code: "fr", level: "fluent", value: 90 },
  { code: "en", level: "fluent", value: 90 },
  { code: "de", level: "advanced", value: 75 },
];

export const SECTIONS = ["about", "experience", "projects", "skills", "education", "achievements", "community", "contact"];
