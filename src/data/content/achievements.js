export const achievementCategories = [
  { id: "all", label: "All Milestones" },
  { id: "personal", label: "Personal" },
  { id: "development", label: "Development" },
  { id: "published", label: "Completed & Published" },
  { id: "technical", label: "Technical" },
  { id: "learning", label: "Learning" },
  { id: "future", label: "Future Milestones" },
];

export const milestones = [
  {
    id: "m-brand",
    number: "01",
    category: "personal",
    categoryLabel: "PERSONAL MILESTONE",
    status: "Completed",
    title: "Establishing ARSLAN SAHIL & AS DEVELOPERS",
    description:
      "Defined a clear personal engineering identity and portfolio architecture under AS DEVELOPERS to unify web projects, technical exploration, and educational resources.",
    relatedLink: "/about",
    relatedLabel: "Read About Profile",
  },
  {
    id: "m-arslan-weblab",
    number: "02",
    category: "published",
    categoryLabel: "PUBLISHED WORK",
    status: "Completed",
    title: "Launching ARSLAN WEBLAB Live on Netlify",
    description:
      "Designed and deployed ARSLAN WEBLAB as a dedicated personal web space highlighting digital creativity and live frontend craftsmanship.",
    relatedLink: "https://arslan-weblab.netlify.app/",
    relatedLabel: "Visit ARSLAN WEBLAB",
    external: true,
  },
  {
    id: "m-project-hubs",
    number: "03",
    category: "published",
    categoryLabel: "COMPLETED PROJECTS",
    status: "Completed",
    title: "Deploying Project Hubs Across Netlify & Vercel",
    description:
      "Published MY PROJECTS HUB on Netlify and PROJECTS HUB on Vercel, organizing personal web experiments into accessible online showcases.",
    relatedLink: "/projects",
    relatedLabel: "Inspect Projects",
  },
  {
    id: "m-git-workflow",
    number: "04",
    category: "development",
    categoryLabel: "DEVELOPMENT MILESTONE",
    status: "Completed",
    title: "Structured Git, GitHub & Multi-Platform Hosting Workflow",
    description:
      "Adopted disciplined source tracking with Git and GitHub inside VS Code, linking repositories seamlessly to both Vercel and Netlify deployments.",
    relatedLink: "/skills",
    relatedLabel: "Explore Workflow Stack",
  },
  {
    id: "m-fullstack-stack",
    number: "05",
    category: "technical",
    categoryLabel: "TECHNICAL ACCOMPLISHMENT",
    status: "In progress",
    title: "Building Across Frontend & Server-Side JavaScript",
    description:
      "Expanded beyond static HTML5 and CSS3 pages into modular React.js interfaces alongside Node.js and Express.js backend routing practice.",
    relatedLink: "/skills",
    relatedLabel: "View Technical Stack",
  },
  {
    id: "m-portfolio-architecture",
    number: "06",
    category: "development",
    categoryLabel: "DEVELOPMENT MILESTONE",
    status: "In progress",
    title: "Centralized Next.js Portfolio & Resource Architecture",
    description:
      "Structured a scalable 10-route portfolio powered by centralized data configurations, SEO metadata helpers, and expandable project and educational resource schemas.",
    relatedLink: "/projects",
    relatedLabel: "Explore Architecture",
  },
  {
    id: "m-self-directed",
    number: "07",
    category: "learning",
    categoryLabel: "LEARNING MILESTONE",
    status: "Ongoing",
    title: "Sustained Self-Directed Technical Discipline",
    description:
      "Developing strong programming fundamentals and problem-solving habits through practical project building alongside academic studies at Punjab College Chishtian.",
    relatedLink: "/education",
    relatedLabel: "View Education & Study",
  },
  {
    id: "m-edu-resources",
    number: "08",
    category: "future",
    categoryLabel: "FUTURE MILESTONE",
    status: "Planned",
    title: "Publishing Open Programming Cheat Sheets & PDF Guides",
    description:
      "Preparing structured frontend, backend, and full-stack learning resources, visual diagrams, and exercises to help fellow learners grasp programming clearly.",
    relatedLink: "/projects",
    relatedLabel: "View Resource Hub",
  },
  {
    id: "m-earning-dev",
    number: "09",
    category: "future",
    categoryLabel: "FUTURE MILESTONE",
    status: "Planned",
    title: "Transitioning Into an Earning Full-Stack Web Developer",
    description:
      "Shipping complete, production-ready full-stack web applications and delivering reliable technical value professionally under AS DEVELOPERS.",
    relatedLink: "/goals",
    relatedLabel: "View Full Roadmap",
  },
];

export const certificates = [];

export const certificateSlotConfig = {
  title: "Verified Certificates & Credentials Archive",
  subtitle: "Expandable Registry for Upcoming Verified Qualifications",
  description:
    "This portfolio strictly displays verified accomplishments only. No fabricated awards or unverified certificates are listed. As formal technical certificates and course credentials are earned, they will be published directly into this centralized archive.",
};

export default milestones;
