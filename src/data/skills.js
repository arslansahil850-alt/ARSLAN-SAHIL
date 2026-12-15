const skills = [
  {
    id: 1,
    title: "Web Foundations",
    description: "Core languages powering structure, visual styling, and browser interactivity.",
    icon: "Code2",
    items: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    id: 2,
    title: "Frontend Development",
    description: "Component architecture and responsive user interface engineering.",
    icon: "Palette",
    items: ["React.js"],
  },
  {
    id: 3,
    title: "Backend Development",
    description: "Server-side JavaScript runtime, routing, and structured API architectures.",
    icon: "Server",
    items: ["Node.js", "Express.js"],
  },
  {
    id: 4,
    title: "Development Tools",
    description: "Daily workspace, version tracking, and AI-assisted research utilities.",
    icon: "GitBranch",
    items: ["VS Code", "ChatGPT"],
  },
  {
    id: 5,
    title: "Deployment & Version Control",
    description: "Source history management, repository hosting, and production web deployment.",
    icon: "Globe",
    items: ["Git", "GitHub", "Vercel", "Netlify"],
  },
  {
    id: 6,
    title: "Digital Exploration",
    description: "Broader domains of computing, mobile platforms, and creative presentation.",
    icon: "Layers",
    items: [
      "Computer Technology",
      "Mobile Technology",
      "Digital Creativity",
    ],
  },
];

export const skillCategories = [
  { id: "all", label: "All Technologies" },
  { id: "fundamentals", label: "Programming & Web Fundamentals" },
  { id: "frontend", label: "Frontend Development" },
  { id: "backend", label: "Backend Development" },
  { id: "tools", label: "Development Tools" },
  { id: "deployment", label: "Deployment & Version Control" },
];

export const detailedTechnologies = [
  {
    id: "html5",
    name: "HTML5",
    category: "fundamentals",
    categoryLabel: "Programming & Web Fundamentals",
    role: "Semantic Structure & Accessibility",
    accent: "cyan",
    purpose:
      "Forms the structural foundation of every web page, defining clear document outlines, meaningful landmarks, and accessible interactive elements.",
    concepts: [
      "Semantic landmarks (header, nav, main, section, article, footer)",
      "Accessible form controls, labels, and validation attributes",
      "Document metadata, Open Graph structure, and SEO-friendly hierarchy",
      "Responsive media markup and clean heading progression",
    ],
    practicalUsage:
      "Used to organize multi-page portfolio routes, structured project showcases, and clean contact forms with built-in browser accessibility.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB", "PROJECTS HUB", "AS DEVELOPERS Portfolio"],
    connections: ["CSS3", "JavaScript", "React.js"],
  },
  {
    id: "css3",
    name: "CSS3",
    category: "fundamentals",
    categoryLabel: "Programming & Web Fundamentals",
    role: "Layout Architecture & Visual Systems",
    accent: "cyan",
    purpose:
      "Controls visual presentation, responsive grid layouts, design token systems, glassmorphic depth, and smooth interactive transitions across screen sizes.",
    concepts: [
      "CSS Grid and Flexbox multi-column responsive compositions",
      "Custom properties (CSS variables) for cohesive color and typography tokens",
      "Media queries, fluid clamp() typography, and reduced-motion accessibility",
      "Custom scrollbars, subtle hover elevations, and atmospheric gradients",
    ],
    practicalUsage:
      "Used to craft the Deep Navy + Aurora design system, responsive navigation drawers, asymmetric project cards, and custom cross-browser scrollbars.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB", "PROJECTS HUB", "AS DEVELOPERS Portfolio"],
    connections: ["HTML5", "JavaScript", "React.js"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "fundamentals",
    categoryLabel: "Programming & Web Fundamentals",
    role: "Application Logic & Interactivity",
    accent: "blue",
    purpose:
      "Powers dynamic behavior in the browser and application logic across both client interfaces and server environments.",
    concepts: [
      "ES6+ syntax, modular imports/exports, and structured data arrays",
      "DOM interactions, event handling, keyboard navigation, and state updates",
      "Client-side filtering, interactive drawers, and form validation logic",
      "Data formatting helpers, URL encoding, and dynamic rendering patterns",
    ],
    practicalUsage:
      "Drives interactive project category filtering, expandable project detail panels, responsive mobile navigation state, and centralized portfolio data modules.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB", "PROJECTS HUB", "Backend Practice Builds"],
    connections: ["HTML5", "CSS3", "React.js", "Node.js"],
  },
  {
    id: "reactjs",
    name: "React.js",
    category: "frontend",
    categoryLabel: "Frontend Development",
    role: "Modular Component UI",
    accent: "blue",
    purpose:
      "Enables building reusable user interface components, predictable UI state, and scalable multi-page frontend architectures.",
    concepts: [
      "Reusable presentational and interactive component composition",
      "Props-driven rendering from centralized configuration and data modules",
      "Hooks such as useState, useEffect, and useRef for interactive UI flows",
      "App Router integration with server and client component boundaries",
    ],
    practicalUsage:
      "Powers this portfolio's modular UI components including Navbar, Footer, ContactForm, ProjectVisualFrame, and interactive project and skills explorers.",
    relatedProjects: ["PROJECTS HUB", "AS DEVELOPERS Portfolio", "Frontend Component Architectures"],
    connections: ["JavaScript", "HTML5", "CSS3", "Vercel"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "backend",
    categoryLabel: "Backend Development",
    role: "Server-Side JavaScript Runtime",
    accent: "violet",
    purpose:
      "Provides a unified JavaScript runtime environment for building server-side logic, API services, automation scripts, and full-stack web tooling.",
    concepts: [
      "Server runtime execution and asynchronous request handling",
      "Module architecture, package management with npm, and environment configs",
      "Serving structured JSON payloads and backend application workflows",
      "Connecting frontend builds with server-side logic and local tooling",
    ],
    practicalUsage:
      "Applied in backend practice architectures, local server environments, and full-stack project foundations alongside Express.js.",
    relatedProjects: ["Node.js & Express.js Backend Practice Suite", "Full-Stack Architecture Foundations"],
    connections: ["JavaScript", "Express.js", "Git", "VS Code"],
  },
  {
    id: "expressjs",
    name: "Express.js",
    category: "backend",
    categoryLabel: "Backend Development",
    role: "Minimalist Web & API Framework",
    accent: "violet",
    purpose:
      "Simplifies structuring server routes, middleware pipelines, request parsing, and RESTful backend APIs on top of Node.js.",
    concepts: [
      "Route definition and modular router organization",
      "Middleware pipelines for request logging, parsing, and validation",
      "Structured JSON responses and HTTP status code handling",
      "Clean separation between routes, handlers, and configuration",
    ],
    practicalUsage:
      "Used in backend practice builds to design structured REST API endpoints, route handlers, and modular server-side project templates.",
    relatedProjects: ["Node.js & Express.js Backend Practice Suite", "REST API Practice Foundations"],
    connections: ["Node.js", "JavaScript", "GitHub"],
  },
  {
    id: "git",
    name: "Git",
    category: "deployment",
    categoryLabel: "Deployment & Version Control",
    role: "Distributed Version Control",
    accent: "turquoise",
    purpose:
      "Tracks code revisions safely across every stage of development, enabling structured commits, experimentation, and clean project history.",
    concepts: [
      "Repository initialization, staging, and descriptive commit workflows",
      "Branching for feature isolation and iterative improvements",
      "Inspecting diffs and tracking modifications across codebases",
      "Synchronizing local changes with remote GitHub repositories",
    ],
    practicalUsage:
      "Used across every portfolio iteration and web project to track edits safely before pushing updates to live hosting.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB", "PROJECTS HUB", "AS DEVELOPERS Portfolio"],
    connections: ["GitHub", "VS Code", "Vercel", "Netlify"],
  },
  {
    id: "github",
    name: "GitHub",
    category: "deployment",
    categoryLabel: "Deployment & Version Control",
    role: "Repository Hosting & Code Collaboration",
    accent: "turquoise",
    purpose:
      "Hosts source code repositories, organizes public and private builds, and serves as the continuous deployment bridge to Vercel and Netlify.",
    concepts: [
      "Remote repository organization and clear project documentation",
      "Connecting repositories directly to Vercel and Netlify build pipelines",
      "Maintaining an accessible public portfolio of source repositories",
      "Tracking project evolution across commits and updates",
    ],
    practicalUsage:
      "Central hub for storing project source code and powering automated live deployments from committed branches.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB", "PROJECTS HUB", "AS DEVELOPERS Portfolio"],
    connections: ["Git", "Vercel", "Netlify"],
  },
  {
    id: "vscode",
    name: "VS Code",
    category: "tools",
    categoryLabel: "Development Tools",
    role: "Primary Code Editor & Workspace",
    accent: "cyan",
    purpose:
      "Serves as the daily engineering workspace for authoring HTML, CSS, JavaScript, React, and Node.js code with integrated terminal and diagnostics.",
    concepts: [
      "Multi-file project navigation and workspace organization",
      "Integrated terminal workflows for running dev servers and builds",
      "Syntax highlighting, linting feedback, and code formatting",
      "Git source control integration directly inside the editor",
    ],
    practicalUsage:
      "Used daily to author, refactor, test, and inspect every component, stylesheet, and data file across all projects.",
    relatedProjects: ["All Web & Backend Builds"],
    connections: ["Git", "Node.js", "React.js"],
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "deployment",
    categoryLabel: "Deployment & Version Control",
    role: "Frontend & Next.js Cloud Deployment",
    accent: "blue",
    purpose:
      "Provides fast global edge hosting, preview builds, and streamlined deployment pipelines tailored for React and Next.js web projects.",
    concepts: [
      "Git-triggered automatic production builds and preview URLs",
      "Zero-config Next.js App Router optimization and asset delivery",
      "Environment verification and clean public URL routing",
      "Monitoring build outputs and production bundle readiness",
    ],
    practicalUsage:
      "Used to publish live web projects online, including the PROJECTS HUB deployment on Vercel.",
    relatedProjects: ["PROJECTS HUB"],
    connections: ["GitHub", "React.js", "Git"],
  },
  {
    id: "netlify",
    name: "Netlify",
    category: "deployment",
    categoryLabel: "Deployment & Version Control",
    role: "Static & Web App Hosting Platform",
    accent: "turquoise",
    purpose:
      "Delivers reliable web hosting, continuous Git deployment, and fast CDN distribution for personal websites and creative project hubs.",
    concepts: [
      "Publishing static and modern web builds to global CDN endpoints",
      "Custom subdomain management and clean HTTPS delivery",
      "Automated rebuilds on repository updates",
      "Quick iteration and live verification of responsive designs",
    ],
    practicalUsage:
      "Hosts live personal web hubs including ARSLAN WEBLAB and MY PROJECTS HUB.",
    relatedProjects: ["ARSLAN WEBLAB", "MY PROJECTS HUB"],
    connections: ["GitHub", "HTML5", "CSS3", "JavaScript"],
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "tools",
    categoryLabel: "Development Tools",
    role: "AI Research & Technical Workflow Aid",
    accent: "violet",
    purpose:
      "Accelerates technical exploration, architectural brainstorming, error troubleshooting, and structuring educational programming notes.",
    concepts: [
      "Exploring unfamiliar error messages and debugging hypotheses",
      "Comparing alternative layout and API patterns cleanly",
      "Drafting structured study outlines and programming concept summaries",
      "Validating edge cases and reviewing code clarity",
    ],
    practicalUsage:
      "Integrated into self-directed research and problem-solving workflows while verifying all code directly inside VS Code and local builds.",
    relatedProjects: ["Educational Resource Planning", "Self-Directed Research"],
    connections: ["VS Code", "JavaScript", "Node.js"],
  },
];

export const stackPipelineNodes = [
  {
    step: "01",
    eyebrow: "WEB FUNDAMENTALS",
    title: "HTML5 + CSS3 + JavaScript",
    description:
      "Semantic markup, responsive Deep Navy + Aurora stylesheets, and interactive client-side behavior.",
    accent: "cyan",
  },
  {
    step: "02",
    eyebrow: "FRONTEND UI",
    title: "React.js Components",
    description:
      "Reusable UI components, structured page routes, and centralized data-driven interfaces.",
    accent: "blue",
  },
  {
    step: "03",
    eyebrow: "BACKEND LOGIC",
    title: "Node.js + Express.js",
    description:
      "Server runtime execution, RESTful route structures, middleware handling, and API foundations.",
    accent: "violet",
  },
  {
    step: "04",
    eyebrow: "WORKFLOW & CLOUD",
    title: "Git, GitHub, Vercel & Netlify",
    description:
      "Clean version tracking in VS Code, repository hosting, and production web deployments.",
    accent: "turquoise",
  },
];

export const skillVideoPlaylists = {
  html5: [
    "/videos/html/html-1.mp4",
    "/videos/html/html-2.mp4",
    "/videos/html/html-3.mp4",
    "/videos/html/html-4.mp4",
    "/videos/html/html-5.mp4",
    "/videos/html/html-6.mp4",
    "/videos/html/html-7.mp4",
    "/videos/html/html-8.mp4",
    "/videos/html/html.mp4",
  ],
  css3: [
    "/videos/css/css-1.mp4",
    "/videos/css/css-2.mp4",
  ],
  javascript: [
    "/videos/js/js-1.mp4",
    "/videos/js/js-2.mp4",
    "/videos/js/js-3.mp4",
  ],
  reactjs: [
    "/videos/react/react-1.mp4",
    "/videos/react/react-2.mp4",
    "/videos/react/react-3.mp4",
  ],
  nodejs: [
    "/videos/node/node-1.mp4",
    "/videos/node/node-2.mp4",
  ],
};

export default skills;
