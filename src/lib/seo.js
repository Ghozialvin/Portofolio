// Search-engine metadata for every public page.
// Plain data only (no Vite/React imports): scripts/generate-seo.mjs reads this file at build time.

export const SITE_URL = "https://ghozialvin.github.io";
export const SITE_NAME = "Ghozi Alvin Karim - Portfolio";
export const OG_IMAGE = "/og-image.jpg";

// Paths end with "/" because GitHub Pages serves each page from <path>/index.html.
export const PAGES = {
  home: {
    path: "/",
    label: "Home",
    title: "Ghozi Alvin Karim - Portfolio",
    description:
      "Portfolio of Ghozi Alvin Karim, a Data Science graduate from Institut Teknologi Sumatera working as a Data Analyst. Explore data analytics, machine learning and BI dashboard projects.",
  },
  about: {
    path: "/about/",
    label: "About",
    title: "About | Ghozi Alvin Karim - Portfolio",
    description:
      "Data Science graduate from the Sumatra Institute of Technology focused on data analytics, business intelligence, predictive modelling and risk data analysis.",
  },
  projects: {
    path: "/projects/",
    label: "Projects & Research",
    title: "Projects & Research | Ghozi Alvin Karim - Portfolio",
    description:
      "Selected projects and research: freelance client work, machine learning, computer vision, spatial clustering and interactive data dashboards.",
  },
  experience: {
    path: "/experience/",
    label: "Experience",
    title: "Professional Experience | Ghozi Alvin Karim - Portfolio",
    description:
      "Work experience as a Data Analyst, freelance data analyst and data science intern at ID/X Partners, Home Credit Indonesia and PUPR BBWSMS.",
  },
  education: {
    path: "/education/",
    label: "Education & Leadership",
    title: "Education & Leadership | Ghozi Alvin Karim - Portfolio",
    description:
      "Bachelor of Data Science at Institut Teknologi Sumatera (ITERA), teaching and laboratory assistantships, and organisational leadership.",
  },
  certifications: {
    path: "/certifications/",
    label: "Certifications",
    title: "Certifications | Ghozi Alvin Karim - Portfolio",
    description:
      "Certifications in data science, machine learning, Azure AI and AWS cloud, plus laboratory assistant credentials from ITERA.",
  },
};

// Sections that also have their own page (candidates for Google sitelinks).
export const SECTION_PAGE_KEYS = ["about", "projects", "experience", "education", "certifications"];

export const pageUrl = (path) => `${SITE_URL}${path}`;

// Where a navigation target lives: its own page, or an anchor on the home page.
export const sectionHref = (target) => {
  if (target === "hero") return "/";
  return PAGES[target] && target !== "home" ? PAGES[target].path : `/#${target}`;
};
