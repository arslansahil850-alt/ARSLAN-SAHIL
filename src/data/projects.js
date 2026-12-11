export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "featured", label: "Featured" },
  { id: "business", label: "Business & Agency" },
  { id: "hospitality", label: "Hospitality & Food" },
  { id: "health", label: "Health & Fitness" },
  { id: "commerce", label: "E-Commerce" },
  { id: "education", label: "Education" },
  { id: "ui-components", label: "UI Components" },
  { id: "interactive", label: "Interactive" },
];

export const projectStatuses = [
  { id: "all", label: "All Statuses" },
  { id: "Completed", label: "Completed" },
];

export const projectPrinciples = [
  {
    title: "Clear Architecture",
    description:
      "Organizing routes, centralized data, and semantic layouts so every project stays readable, accessible, and easy to extend.",
  },
  {
    title: "Practical Execution",
    description:
      "Applying HTML5, CSS3, JavaScript, and modern deployment workflows directly inside real builds and focused exercises.",
  },
  {
    title: "Honest Presentation",
    description:
      "Clearly distinguishing curated frontend deployments and interactive tools from structured backend learning phases.",
  },
];

const projects = [
  {
    id: "stayora",
    slug: "stayora",
    name: "Stayora",
    tagline: "Hotel Booking & Destination Discovery UI",
    description:
      "A responsive hotel booking website featuring destination discovery, curated stays, exclusive offers, and interactive booking flows.",
    url: "https://hotel-booking-website-alpha-gray.vercel.app/",
    liveUrl: "https://hotel-booking-website-alpha-gray.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Stayora-Website",
    platform: "Vercel",
    section: "frontend",
    status: "Completed",
    category: "hospitality",
    categories: ["featured", "hospitality"],
    screenshot: "/images/real%20estate.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    features: [
      "Destination discovery layout with curated stay highlights",
      "Exclusive offers and interactive stay browsing flow",
      "Responsive layout structured across desktop and mobile screens",
    ],
    learningObjectives: [
      "Designing editorial hospitality typography and deep-green palette contrast",
      "Structuring intuitive booking navigation and call-to-action hierarchy",
      "Shipping and verifying live frontend builds on Vercel",
    ],
    challengesAndSolutions: [
      {
        challenge: "Balancing visual elegance with clear stay discovery controls.",
        solution:
          "Organized hero entry actions, featured destinations, and concise section spacing.",
      },
    ],
  },
  {
    id: "nexora",
    slug: "nexora",
    name: "Nexora",
    tagline: "Smart Business Analytics & Services Website",
    description:
      "A modern business services and analytics landing website with a clean overview dashboard preview, feature sections, and client-focused layout.",
    url: "https://nexora-webproject.netlify.app/",
    liveUrl: "https://nexora-webproject.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Business-Service-Web/",
    platform: "Netlify",
    section: "frontend",
    status: "Completed",
    category: "business",
    categories: ["featured", "business"],
    screenshot: "/images/nexora.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    features: [
      "Client-focused business overview with structured metric preview cards",
      "Interactive navigation covering Features, Dashboard, Pricing, and FAQ",
      "Responsive multi-section layout deployed on Netlify",
    ],
    learningObjectives: [
      "Presenting SaaS and business service metrics cleanly above the fold",
      "Building modular responsive sections with consistent spacing tokens",
      "Testing live deployments across screen sizes on Netlify",
    ],
    challengesAndSolutions: [
      {
        challenge: "Keeping data-heavy business overview cards readable on smaller viewports.",
        solution:
          "Used clean grid cards with clear typography scale and balanced whitespace.",
      },
    ],
  },
  {
    id: "shopping-website",
    slug: "shopping-website",
    name: "Shopping Website",
    tagline: "Voltix Electronics E-Commerce Storefront",
    description:
      "An electronics shopping storefront (Voltix) featuring interactive product listings, search, category filters, sorting, wishlist, and shopping cart.",
    url: "https://shopping-demo-website.netlify.app/",
    liveUrl: "https://shopping-demo-website.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Shopping-Website/",
    platform: "Netlify",
    section: "frontend",
    status: "Completed",
    category: "commerce",
    categories: ["featured", "commerce"],
    screenshot: "/images/shopping.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    features: [
      "Interactive product catalog with search, filtering, and sorting",
      "Client-side wishlist and shopping cart state management",
      "Mobile-friendly navigation across product categories",
    ],
    learningObjectives: [
      "Managing interactive cart, wishlist, and filter state in JavaScript",
      "Structuring clear product cards and header search bars",
      "Maintaining responsive storefront usability on mobile screens",
    ],
    challengesAndSolutions: [
      {
        challenge: "Coordinating search, category filtering, and cart updates cleanly in the DOM.",
        solution:
          "Structured modular JavaScript state handlers for catalog rendering and cart totals.",
      },
    ],
  },
  {
    id: "real-estate-website",
    slug: "real-estate-website",
    name: "Real Estate Website",
    tagline: "Estateora Property Discovery & Listings",
    description:
      "A responsive real estate website (Estateora) featuring property search, advanced filters, saved favorites, property details, and form validation.",
    url: "https://real-estate-wbproject.netlify.app/",
    liveUrl: "https://real-estate-wbproject.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Real-Estate-Website/",
    platform: "Netlify",
    section: "frontend",
    status: "Completed",
    category: "business",
    categories: ["featured", "business"],
    screenshot: "/images/real-estate.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    features: [
      "Property search bar with location, type, purpose, and budget filters",
      "Favorites workflow, property details, and agent showcase sections",
      "Client-side contact form validation and responsive grid layout",
    ],
    learningObjectives: [
      "Implementing multi-criteria property filtering in JavaScript",
      "Designing high-contrast editorial real estate hero sections",
      "Validating inquiry forms cleanly on the frontend",
    ],
    challengesAndSolutions: [
      {
        challenge: "Keeping multi-field property filters intuitive on mobile and desktop.",
        solution:
          "Arranged filter controls in a responsive search bar that collapses cleanly on narrow screens.",
      },
    ],
  },
  {
    id: "gym-fitness-website",
    slug: "gym-fitness-website",
    name: "Gym Fitness Website",
    tagline: "Forge Fitness Club & BMI Calculator",
    description:
      "A modern gym and fitness club website featuring training programs, membership plans, interactive BMI calculator, and responsive mobile layout.",
    url: "https://gym-fitness-website-cyan.vercel.app/",
    liveUrl: "https://gym-fitness-website-cyan.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Gym-Website",
    platform: "Vercel",
    section: "frontend",
    status: "Completed",
    category: "health",
    categories: ["health"],
    screenshot: "/images/gym-web.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    features: [
      "Training programs, trainer profiles, and membership plan tiers",
      "Interactive BMI calculator for quick fitness feedback",
      "High-contrast energetic typography and responsive mobile menu",
    ],
    learningObjectives: [
      "Building interactive utility calculators inside a multi-section site",
      "Structuring clear membership comparison cards",
      "Deploying and verifying responsive layouts on Vercel",
    ],
    challengesAndSolutions: [
      {
        challenge: "Presenting programs, trainers, and membership plans without clutter.",
        solution:
          "Separated sections with clear visual anchors, badges, and balanced card spacing.",
      },
    ],
  },
  {
    id: "dental-website",
    slug: "dental-website",
    name: "Dental Website",
    tagline: "SmileCare Dental Clinic Showcase",
    description:
      "A responsive dental clinic website (SmileCare) presenting dental services, specialist profiles, patient testimonials, and appointment booking UI.",
    url: "https://dental-web-fawn.vercel.app/",
    liveUrl: "https://dental-web-fawn.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Dental-Web/",
    platform: "Vercel",
    section: "frontend",
    status: "Completed",
    category: "health",
    categories: ["health"],
    screenshot: "/images/dental-web.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    features: [
      "Clean medical aesthetic with clear service and dentist sections",
      "Patient testimonials and appointment booking call-to-actions",
      "Responsive layout tailored for desktop and mobile patients",
    ],
    learningObjectives: [
      "Designing trustworthy healthcare typography and soft contrast palettes",
      "Organizing service cards and clinic contact details clearly",
      "Ensuring accessible navigation and clean button hierarchy",
    ],
    challengesAndSolutions: [
      {
        challenge: "Conveying approachable clinical trust while keeping appointment actions prominent.",
        solution:
          "Paired soft teal accents with direct header and hero booking controls.",
      },
    ],
  },
  {
    id: "classic-food-web",
    slug: "classic-food-web",
    name: "Classic Food Web",
    tagline: "CraveKitchen Restaurant & Menu Layout",
    description:
      "A responsive restaurant website (CraveKitchen) featuring curated food categories, menu sections, chef specials, and interactive cart UI.",
    url: "https://classic-foodie-web.vercel.app/",
    liveUrl: "https://classic-foodie-web.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/FOODIE",
    platform: "Vercel",
    section: "frontend",
    status: "Completed",
    category: "hospitality",
    categories: ["hospitality"],
    screenshot: "/images/classis-foodie.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    features: [
      "Structured restaurant menu sections and food categories",
      "Specials highlight and interactive header cart counter",
      "Warm editorial food presentation across desktop and mobile",
    ],
    learningObjectives: [
      "Presenting rich food imagery with warm serif and sans-serif pairing",
      "Organizing browseable category tabs and menu cards",
      "Maintaining responsive alignment across mobile viewports",
    ],
    challengesAndSolutions: [
      {
        challenge: "Balancing appetizing hero photography with clear menu navigation.",
        solution:
          "Framed dish photography alongside concise copy and direct menu links.",
      },
    ],
  },
  {
    id: "digital-agency",
    slug: "digital-agency",
    name: "Digital Agency",
    tagline: "Dark-Surface Digital Agency Landing",
    description:
      "A modern dark-themed digital agency interface showcasing services, selected work, engineering process steps, and project inquiry actions.",
    url: "https://digital-agency-web-green.vercel.app/",
    liveUrl: "https://digital-agency-web-green.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Digital-Agency/",
    platform: "Vercel",
    section: "frontend",
    status: "Completed",
    category: "business",
    categories: ["business"],
    screenshot: "/images/digital-agency.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vercel"],
    features: [
      "Bold agency hero with clear services, work, and process navigation",
      "Dark-surface grid aesthetic with sharp contrast and call-to-actions",
      "Responsive layout adapting cleanly to tablet and mobile devices",
    ],
    learningObjectives: [
      "Crafting strong dark-mode contrast and bold typographic hierarchy",
      "Structuring agency service offerings and workflow steps",
      "Delivering fast static deployments on Vercel",
    ],
    challengesAndSolutions: [
      {
        challenge: "Making bold headline typography scale smoothly across screens.",
        solution:
          "Used fluid spacing and balanced two-column hero composition.",
      },
    ],
  },
  {
    id: "learn-com",
    slug: "learn-com",
    name: "Learn.com",
    tagline: "Educational Portal & Course Discovery Layout",
    description:
      "An educational web portal featuring subject categories, featured courses, curated learning articles, and a structured inquiry section.",
    url: "https://learning-demo-website.netlify.app/",
    liveUrl: "https://learning-demo-website.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Learning-Website/",
    platform: "Netlify",
    section: "frontend",
    status: "Completed",
    category: "education",
    categories: ["education"],
    screenshot: "/images/learning.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    features: [
      "Subject exploration grid alongside featured course cards",
      "Latest learning articles and About Codelab overview sections",
      "Responsive navigation bar and integrated contact inquiry form",
    ],
    learningObjectives: [
      "Organizing educational content across multi-section landing pages",
      "Maintaining clear visual hierarchy across subjects, courses, and articles",
      "Shipping clean static web builds on Netlify",
    ],
    challengesAndSolutions: [
      {
        challenge: "Presenting multiple learning content types without overwhelming first-time visitors.",
        solution:
          "Separated subjects, featured courses, and articles into distinct scannable card grids.",
      },
    ],
  },
  {
    id: "foodie-com",
    slug: "foodie-com",
    name: "FOODIE.com",
    tagline: "Food Discovery & Interactive Menu Browser",
    description:
      "A responsive food discovery website featuring visual category filtering, live dish search, favorite toggles, and interactive add-to-cart controls.",
    url: "https://foodie-website-by-arslan.netlify.app/",
    liveUrl: "https://foodie-website-by-arslan.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/FOODIE/",
    platform: "Netlify",
    section: "frontend",
    status: "Completed",
    category: "hospitality",
    categories: ["hospitality"],
    screenshot: "/images/foodie.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    features: [
      "Interactive food category cards and live dish search filtering",
      "Favorite heart toggles and add-to-cart interaction buttons",
      "Crisp white-and-coral UI deployed cleanly on Netlify",
    ],
    learningObjectives: [
      "Implementing real-time search and category filtering on menu items",
      "Designing high-contrast product cards with rating and pricing badges",
      "Building smooth interactive DOM state updates in vanilla JavaScript",
    ],
    challengesAndSolutions: [
      {
        challenge: "Keeping dish browsing fast while combining category selection and text search.",
        solution:
          "Connected category filter triggers directly with live input filtering over menu items.",
      },
    ],
  },
];

export const interactiveProjects = [
  {
    id: "modern-todo",
    name: "Modern ToDo",
    description:
      "Interactive productivity workspace with task creation, category and priority filtering, search, due dates, and daily completion progress.",
    liveUrl: "https://realistic-todo-app.netlify.app/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive"],
    screenshot: "/images/modern-todo.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
  {
    id: "weather-app",
    name: "Weather App",
    description:
      "City weather lookup tool displaying temperature, feels-like readings, humidity, and wind speed in a clean interface.",
    liveUrl: "https://weather-app-by-arslan.netlify.app/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive"],
    screenshot: "/images/weather.-app.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
  {
    id: "quiz-app",
    name: "Quiz App",
    description:
      "Interactive multiple-choice quiz web app tracking question progress and live user scores.",
    liveUrl: "https://quiz-app-by-arslan.netlify.app/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive"],
    screenshot: "/images/quizes.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
  {
    id: "web-loaders",
    name: "Web Loaders",
    description:
      "CSS animation gallery (LoaderLab) featuring 60 handcrafted pure-CSS loaders with copy-ready snippets and interactive playground.",
    liveUrl: "https://webloaders.netlify.app/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive", "ui-components"],
    screenshot: "/images/loaders.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
  {
    id: "navbar-collections",
    slug: "navbar-collections",
    name: "Navbar Collections",
    description:
      "Curated showcase of 10 modern responsive navigation bar designs covering horizontal headers, split logos, dashboard sidebars, and mobile bottom bars.",
    url: "https://navbar-collections.netlify.app/",
    liveUrl: "https://navbar-collections.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Navbars/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive", "ui-components"],
    screenshot: "/images/navbars.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
  {
    id: "calculator-app",
    slug: "calculator-app",
    name: "Calculator App",
    description:
      "Interactive dark-mode JavaScript calculator supporting arithmetic operations, percentages, parentheses, sign toggles, exponents, and instant clearing.",
    url: "https://calculator-app-by-arslan.netlify.app/",
    liveUrl: "https://calculator-app-by-arslan.netlify.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Calculator-App/",
    platform: "Netlify",
    section: "interactive",
    status: "Completed",
    category: "interactive",
    categories: ["interactive"],
    screenshot: "/images/basic-calculator.webp",
    technologies: ["HTML5", "CSS3", "JavaScript", "Netlify"],
  },
];

export const curatedProjects = [...projects, ...interactiveProjects];

export const backendJourneyPhases = [
  {
    phase: "01",
    id: "backend-phase-1",
    title: "JavaScript & Backend Basics",
    subtitle: "Phase 1 · 10-Day Core Curriculum",
    description:
      "Structured learning phase covering modern ES6+ JavaScript features, asynchronous programming patterns, and API fundamentals for server-side development.",
    liveUrl: "https://backend-phase-1-tawny.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-1",
    screenshot: "/images/backend-phase-1.webp",
    technologies: ["JavaScript", "ES6+", "Async/Await", "APIs"],
  },
  {
    phase: "02",
    id: "backend-phase-2",
    title: "Node.js & Express.js Foundations",
    subtitle: "Phase 2 · 15-Day Server Track",
    description:
      "Learning project exploring Node.js runtime fundamentals, Express.js routing, middleware pipelines, and building structured REST APIs.",
    liveUrl: "https://backend-phase-2.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-2",
    screenshot: "/images/backend-phase-2.webp",
    technologies: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    phase: "03",
    id: "backend-phase-3",
    title: "Database Development & MongoDB",
    subtitle: "Phase 3 · 15-Day Data Track",
    description:
      "Learning exercises focused on data modeling, MongoDB, Mongoose ODM schemas, indexing concepts, and connecting databases to Express APIs.",
    liveUrl: "https://backend-bhase-2.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-3",
    screenshot: "/images/backend-phase-3.webp",
    technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
  },
  {
    phase: "04",
    id: "backend-phase-4",
    title: "Authentication & Authorization",
    subtitle: "Phase 4 · 10-Day Security Track",
    description:
      "Practical backend security learning covering bcrypt password hashing, JWT tokens, HttpOnly cookies, role-based access control, and Express hardening.",
    liveUrl: "https://backend-phase-4-five.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-4",
    screenshot: "/images/backend-phase-4.webp",
    technologies: ["Node.js", "Express.js", "JWT", "bcrypt"],
  },
  {
    phase: "05",
    id: "backend-phase-5",
    title: "Advanced Backend Development",
    subtitle: "Phase 5 · 16-Day Architecture Track",
    description:
      "Structured backend engineering track covering modular MVC/service architecture, security middleware, media pipelines, pagination, search, and OpenAPI docs.",
    liveUrl: "https://backend-phase-5.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-5",
    screenshot: "/images/backend-phase-5.webp",
    technologies: ["Node.js", "Express.js", "MongoDB", "OpenAPI"],
  },
  {
    phase: "06",
    id: "backend-phase-6",
    title: "Production-Ready Backend Systems",
    subtitle: "Phase 6 · 18-Day Systems Track",
    description:
      "Capstone backend learning curriculum covering clean architecture, distributed caching, queues, real-time messaging, database optimization, Docker, and CI/CD.",
    liveUrl: "https://backend-phase-6.vercel.app/",
    githubUrl: "https://github.com/arslansahil850-alt/Backend-Phase-6",
    screenshot: "/images/backend-phase-6.webp",
    technologies: ["Node.js", "Express.js", "Docker", "CI/CD"],
  },
];

export const projectsHubConfig = {
  eyebrow: "WIDER COLLECTION // EXTERNAL DESTINATION",
  heading: "Explore More Projects",
  description:
    "Explore my wider collection of development projects, experiments, learning resources, and practical coding work.",
  primaryUrl: "https://projects-hub-snowy.vercel.app/",
  ctaLabel: "Visit Projects Hub",
  screenshot: "/images/projects-hub.webp",
  highlights: [
    "Frontend & UI Experiments",
    "Backend Learning Tracks",
    "Practical Coding Archive",
  ],
};

export default projects;
