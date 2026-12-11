export const resourceTracks = [
  { id: "all", label: "All Tracks" },
  { id: "Frontend", label: "Frontend Resources" },
  { id: "Backend", label: "Backend Resources" },
  { id: "Full-Stack", label: "Full-Stack Resources" },
];

export const resourceFormats = [
  "Programming Cheat Sheets",
  "HTML, CSS & JS Practice Materials",
  "Programming Diagrams & Images",
  "Complete PDF Tutorials",
  "Downloadable Guides",
  "Source Code Examples",
  "Practical Exercises",
  "Challenges & Solutions",
];

const educationalResources = [
  {
    id: "res-html-css-cheatsheet",
    title: "HTML5 & CSS3 Visual Cheat Sheet Pack",
    track: "Frontend",
    format: "Programming Cheat Sheets",
    assetTypes: ["PDF Tutorial", "Cheat Sheet", "Diagram"],
    status: "Planned",
    description:
      "Quick-reference layouts for semantic HTML5 landmarks, Flexbox alignment, CSS Grid tracks, and responsive breakpoint structures.",
    topics: ["Semantic Tags", "Flexbox & Grid", "Responsive Breakpoints", "Form Accessibility"],
    challengeNote:
      "Includes visual layout comparisons solving common alignment and overflow bugs.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
  {
    id: "res-js-practice-exercises",
    title: "HTML, CSS & JavaScript Practice Materials",
    track: "Frontend",
    format: "Practical Exercises",
    assetTypes: ["Practice Exercises", "Source Code", "Challenges & Solutions"],
    status: "Planned",
    description:
      "Structured hands-on coding exercises covering DOM interactions, array transformations, form validation, and UI state updates with step-by-step solutions.",
    topics: ["DOM Events", "Array Methods", "Form Validation", "Interactive Components"],
    challengeNote:
      "Each exercise pairs a problem prompt with a clean reference solution and explanation.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
  {
    id: "res-react-architecture-guide",
    title: "React.js Component & State Guide",
    track: "Frontend",
    format: "Complete PDF Tutorials",
    assetTypes: ["Complete PDF Tutorial", "Downloadable Guide", "Source Code"],
    status: "Planned",
    description:
      "Comprehensive downloadable tutorial walking through component composition, props design, hooks patterns, and organizing multi-page React applications.",
    topics: ["Component Architecture", "Props & Composition", "Hooks Patterns", "UI Structure"],
    challengeNote:
      "Addresses real-world state placement decisions and avoiding duplicated component logic.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
  {
    id: "res-node-express-diagrams",
    title: "Node.js & Express.js Request Flow Diagrams",
    track: "Backend",
    format: "Programming Diagrams & Images",
    assetTypes: ["Diagram", "Downloadable Guide", "Source Code"],
    status: "Planned",
    description:
      "Visual diagrams and annotated code examples explaining how HTTP requests pass through Express.js routers, middleware layers, and JSON responses.",
    topics: ["Request-Response Cycle", "Middleware Pipelines", "REST Routing", "Error Handling"],
    challengeNote:
      "Clarifies middleware execution order and asynchronous error handling patterns.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
  {
    id: "res-fullstack-blueprint",
    title: "Full-Stack Web App Blueprint & Challenges",
    track: "Full-Stack",
    format: "Challenges & Solutions",
    assetTypes: ["PDF Tutorial", "Source Code", "Challenges & Solutions"],
    status: "Planned",
    description:
      "End-to-end learning resource connecting frontend React interfaces with Node.js and Express.js APIs, Git workflows, and cloud deployment checklists.",
    topics: ["Client-Server Flow", "API Integration", "Git Branching", "Vercel & Netlify Deploy"],
    challengeNote:
      "Covers common deployment mismatches, CORS setup, and environment configuration habits.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
  {
    id: "res-git-workflow-guide",
    title: "Git, GitHub & Deployment Quick Guide",
    track: "Full-Stack",
    format: "Downloadable Guides",
    assetTypes: ["Cheat Sheet", "Downloadable Guide"],
    status: "Planned",
    description:
      "Practical command reference and step-by-step deployment guide for managing repositories in VS Code and shipping projects to Vercel and Netlify.",
    topics: ["Git Commits", "Branch Workflows", "GitHub Sync", "Production Builds"],
    challengeNote:
      "Includes troubleshooting steps for common repository sync and build check issues.",
    fileUrl: null,
    previewImage: null,
    sourceUrl: null,
  },
];

export default educationalResources;
