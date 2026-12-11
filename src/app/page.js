import Link from "next/link";
import HeroSection from "@/components/home/HeroSection";
import ProjectVisualFrame from "@/components/ui/ProjectVisualFrame";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import BrandLogo from "@/components/ui/BrandLogo";
import projects from "@/data/projects";
import skills, { detailedTechnologies, stackPipelineNodes } from "@/data/skills";
import education from "@/data/content/education";
import milestones from "@/data/content/achievements";
import interests from "@/data/content/interests";
import { goalHorizonGroups } from "@/data/content/goals";
import storyChapters from "@/data/content/story";
import siteConfig from "@/config/site";
import { getGmailComposeUrl, stripGithubOrigin, stripProtocol } from "@/lib/format";
import {
  ArrowUpRight,
  Code2,
  Server,
  GraduationCap,
  Award,
  Compass,
  Mail,
  Layers,
  Terminal,
  Cpu,
  Smartphone,
  Sparkles,
  GitBranch,
  MapPin,
  MessageSquare,
  BookOpen,
} from "lucide-react";

const interestIconMap = {
  "web-development": Code2,
  "computer-technology": Cpu,
  "mobile-technology": Smartphone,
  "digital-creativity": Sparkles,
};

const featuredTechIds = [
  "html5",
  "css3",
  "javascript",
  "reactjs",
  "nodejs",
  "expressjs",
];

const toolIds = ["vscode", "git", "github", "vercel", "netlify", "chatgpt"];

export default function Home() {
  const featuredProject = projects[0];
  const secondaryLiveProjects = projects
    .filter((p) => p.liveUrl && p.id !== featuredProject?.id)
    .slice(0, 2);
  const featuredTechnologies = detailedTechnologies.filter((t) =>
    featuredTechIds.includes(t.id)
  );
  const toolShowcase = detailedTechnologies.filter((t) =>
    toolIds.includes(t.id)
  );
  const coreSkillGroups = skills.filter((s) => [1, 2, 3, 4, 5].includes(s.id));
  const journeyHighlights = [
    storyChapters[0],
    storyChapters[3],
    storyChapters[4],
    storyChapters[5],
    storyChapters[6],
    storyChapters[10],
  ];
  const milestoneHighlights = milestones.slice(0, 4);
  const [shortTermGoals, longTermGoals] = goalHorizonGroups;

  return (
    <main>
      <HeroSection />

      <section id="introduction" className="section container">
        <div className="statement-band">
          <div className="stack-md">
            <span className="eyebrow">01 {"//"} PERSONAL INTRODUCTION</span>
            <h2 className="statement-quote">
              Turning technical curiosity into{" "}
              <span>clean, functional web systems.</span>
            </h2>
            <p className="editorial-card-body">
              Welcome to my personal portfolio under {siteConfig.profile.brand}. Based in {siteConfig.contact.location}, I work across modern frontend and server-side JavaScript technologies to publish live web projects and prepare comprehensive programming resources for fellow learners.
            </p>
            <div className="action-row">
              <Link href="/about" className="inline-action-link">
                Read Full Profile <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/story" className="inline-action-link">
                Explore My Story <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="identity-meta-list no-divider">
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Location</span>
              <span className="identity-meta-value">
                {siteConfig.contact.location}
              </span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Languages</span>
              <span className="identity-meta-value">
                {siteConfig.profile.languages.join(" & ")}
              </span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Institution</span>
              <span className="identity-meta-value">
                {siteConfig.profile.institution}
              </span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Dev Brand</span>
              <span className="identity-meta-value">
                {siteConfig.profile.brand}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-band-alt">
        <div className="container stack-xl">
          <div className="split-12">
            <article id="about" className="identity-panel col-span-7">
              <div className="stack-md">
                <span className="eyebrow">02 {"//"} ABOUT ME PREVIEW</span>
                <h2 className="section-title">
                  Focused on clarity, craft, and{" "}
                  <span>continuous technical growth.</span>
                </h2>
                <p className="editorial-card-body">
                  I am {siteConfig.profile.name}, a developer and technology explorer combining visual creativity with structured engineering habits. Every website I design aims for clear navigation, accessible markup, responsive layout balance, and dependable code structure.
                </p>
                <ul className="list-clean">
                  <li>
                    Building responsive interfaces with HTML5, CSS3, JavaScript, and React.js
                  </li>
                  <li>
                    Working with Node.js and Express.js to design server-side routing and APIs
                  </li>
                  <li>
                    Organizing codebases in VS Code with Git, GitHub, Vercel, and Netlify
                  </li>
                </ul>
              </div>

              <div className="editorial-card-footer">
                <Link href="/about" className="btn-secondary">
                  More About Me <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <span className="mono-meta text-muted">
                  {siteConfig.profile.brand} · Verified Profile
                </span>
              </div>
            </article>

            <article className="identity-panel col-span-5">
              <div className="stack-md">
                <span className="eyebrow eyebrow-violet">
                  03 {"//"} WORKING APPROACH
                </span>
                <h2 className="section-title title-lg">
                  How I approach <span>engineering.</span>
                </h2>
                <div className="stack-sm">
                  {siteConfig.profile.workingApproach.map((item) => (
                    <div className="project-detail-block" key={item.number}>
                      <span className="eyebrow">
                        {item.number} {"//"} {item.title}
                      </span>
                      <p className="body-sm text-secondary">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </div>

          <div className="stack-md">
            <div className="section-heading-row mb-0">
              <div className="stack-xs">
                <span className="eyebrow eyebrow-turquoise">
                  04 {"//"} TECHNOLOGY INTERESTS
                </span>
                <h2 className="section-title">
                  Core Technical &amp; <span>Creative Domains</span>
                </h2>
              </div>
              <Link href="/interests" className="inline-action-link">
                Explore All Interests <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="bento-4">
              {siteConfig.profile.technologyInterests.map((interest) => {
                const Icon = interestIconMap[interest.id] || Cpu;
                return (
                  <article className="editorial-card" key={interest.id}>
                    <div className="stack-sm">
                      <div className="editorial-card-header">
                        <span className="eyebrow">{interest.eyebrow}</span>
                        <span className="card-icon-box" aria-hidden="true">
                          <Icon size={18} />
                        </span>
                      </div>
                      <h3 className="editorial-card-title title-sm">
                        {interest.title}
                      </h3>
                      <p className="editorial-card-body body-sm">
                        {interest.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section container stack-xl">
        <div className="stack-md">
          <div className="section-heading-row mb-0">
            <div className="stack-xs">
              <span className="eyebrow">05 {"//"} FEATURED SKILLS</span>
              <h2 className="section-title">
                Core Technologies <span>I Build With</span>
              </h2>
              <p className="section-subtitle">
                From semantic browser markup and modular React.js components to server-side Node.js and Express.js execution—without invented percentages.
              </p>
            </div>
            <Link href="/skills" className="btn-primary">
              Full Skills Deep-Dive <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {featuredTechnologies.map((tech) => (
              <article className="editorial-card" key={tech.id}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <span className="eyebrow">{tech.categoryLabel}</span>
                    <span className="tag-pill tag-pill-cyan">{tech.role}</span>
                  </div>
                  <h3 className="editorial-card-title">{tech.name}</h3>
                  <p className="editorial-card-body body-sm">{tech.purpose}</p>
                </div>
                <div className="editorial-card-footer">
                  <div className="chip-group">
                    {tech.connections.map((conn) => (
                      <span className="skill-tag" key={conn}>
                        {conn}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"06 // TECHNICAL SKILLS OVERVIEW"}
            title="Organized Technology"
            highlight="Categories"
            description="A transparent overview of every layer across my development workflow."
            accent="blue"
          />

          <div className="tech-detail-list">
            {coreSkillGroups.map((group) => (
              <div className="tech-detail-row" key={group.id}>
                <div className="tech-detail-name">
                  <span className="mono-meta text-accent">
                    {String(group.id).padStart(2, "0")}
                  </span>
                  <h3 className="editorial-card-title title-sm">{group.title}</h3>
                </div>
                <p className="editorial-card-body body-sm">{group.description}</p>
                <div className="chip-group">
                  {group.items.map((item) => (
                    <span className="tag-pill tag-pill-blue" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-lg">
          <SectionHeading
            eyebrow={"07 // ENGINEERING SHOWCASES"}
            title="Frontend, Backend &"
            highlight="Full-Stack Architecture"
            description="How client interfaces, server logic, and deployment workflows connect across my work."
            accent="violet"
          />

          <div className="showcase-split-3">
            <article className="showcase-module editorial-card-accent-cyan">
              <div className="stack-md">
                <div className="editorial-card-header">
                  <span className="eyebrow">08 {"//"} FRONTEND SHOWCASE</span>
                  <span className="card-icon-box" aria-hidden="true">
                    <Layers size={20} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Interactive &amp; Responsive Interfaces
                </h3>
                <p className="editorial-card-body body-sm">
                  Structured HTML5 semantics, responsive CSS3 Grid and Flexbox layouts, interactive JavaScript state, and reusable React.js components designed for seamless rendering on every viewport.
                </p>
                <ul className="list-clean">
                  <li>Multi-page App Router navigation &amp; filtering</li>
                  <li>Glassmorphic Deep Navy + Aurora visual hierarchy</li>
                  <li>Accessible keyboard navigation and reduced-motion care</li>
                </ul>
              </div>
              <div className="chip-group">
                <span className="tag-pill tag-pill-cyan">HTML5</span>
                <span className="tag-pill tag-pill-cyan">CSS3</span>
                <span className="tag-pill tag-pill-blue">JavaScript</span>
                <span className="tag-pill tag-pill-blue">React.js</span>
              </div>
            </article>

            <article className="showcase-module editorial-card-accent-violet">
              <div className="stack-md">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-violet">
                    09 {"//"} BACKEND SHOWCASE
                  </span>
                  <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                    <Server size={20} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Server Logic &amp; REST APIs
                </h3>
                <p className="editorial-card-body body-sm">
                  Working with Node.js and Express.js to architect clean server routing, request parsing middleware, structured JSON payloads, and reliable backend templates in local builds.
                </p>
                <ul className="list-clean">
                  <li>Express.js modular routers and endpoint design</li>
                  <li>Clean request validation and HTTP status conventions</li>
                  <li>Preparing scalable API foundations for connected apps</li>
                </ul>
              </div>
              <div className="chip-group">
                <span className="tag-pill tag-pill-violet">Node.js</span>
                <span className="tag-pill tag-pill-violet">Express.js</span>
                <span className="tag-pill">REST Routing</span>
              </div>
            </article>

            <article className="showcase-module editorial-card-accent-blue">
              <div className="stack-md">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-blue">
                    10 {"//"} FULL-STACK PREVIEW
                  </span>
                  <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                    <Terminal size={20} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  End-to-End Application Flow
                </h3>
                <p className="editorial-card-body body-sm">
                  Connecting React.js frontend views with Node.js and Express.js APIs, tracked in Git/GitHub and shipped to Vercel or Netlify as unified full-stack web solutions.
                </p>
                <ul className="list-clean">
                  <li>Shared data schemas across UI and backend endpoints</li>
                  <li>Disciplined Git commit history and repository structure</li>
                  <li>Planned full-stack application releases under AS DEVELOPERS</li>
                </ul>
              </div>
              <div className="chip-group">
                <span className="tag-pill tag-pill-blue">React + Express</span>
                <span className="tag-pill tag-pill-turquoise">Git + Cloud</span>
              </div>
            </article>
          </div>

          <div className="architecture-diagram">
            {stackPipelineNodes.map((node) => (
              <div className="architecture-node" key={node.step}>
                <span className="eyebrow">
                  {node.step} {"//"} {node.eyebrow}
                </span>
                <h3 className="architecture-node-title">{node.title}</h3>
                <p className="architecture-node-body">{node.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section section-band-alt">
        <div className="container stack-xl">
          <div className="section-heading-row mb-0">
            <div className="stack-xs">
              <span className="eyebrow eyebrow-turquoise">
                11 {"//"} FEATURED PROJECTS
              </span>
              <h2 className="section-title">
                Published Websites &amp; <span>Project Builds</span>
              </h2>
              <p className="section-subtitle">
                Live web projects hosted on Netlify and Vercel alongside active full-stack, backend practice, and planned educational initiatives.
              </p>
            </div>
            <Link href="/projects" className="btn-primary">
              Explore All Projects &amp; Guides{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {featuredProject && (
            <article className="project-spotlight">
              <ProjectVisualFrame
                project={featuredProject}
                badge="FEATURED"
                footerLabel="Live Website"
              />

              <div className="project-spotlight-body">
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <span className="eyebrow">SPOTLIGHT DEPLOYMENT</span>
                    <span className="status-badge status-completed">
                      {featuredProject.status}
                    </span>
                  </div>
                  <h3 className="section-title title-lg">
                    {featuredProject.name}
                  </h3>
                  <p className="editorial-card-body">
                    {featuredProject.description}
                  </p>
                  <div className="chip-group">
                    {featuredProject.technologies.map((tech) => (
                      <span className="skill-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="editorial-card-footer">
                  <a
                    href={featuredProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Visit Live Site <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <span className="mono-meta text-muted">
                    {stripProtocol(featuredProject.liveUrl)} · Hosted on{" "}
                    {featuredProject.platform}
                  </span>
                </div>
              </div>
            </article>
          )}

          <div className="grid-2">
            {secondaryLiveProjects.map((project) => (
              <article className="editorial-card" key={project.id}>
                <div className="stack-md">
                  <ProjectVisualFrame project={project} />
                  <div className="editorial-card-header">
                    <span className="project-number">
                      PROJECT {String(project.id).padStart(2, "0")}
                    </span>
                    <span className="status-badge status-completed">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="editorial-card-title">{project.name}</h3>
                  <p className="editorial-card-body body-sm">
                    {project.description}
                  </p>
                  <div className="chip-group">
                    {project.technologies.map((tech) => (
                      <span className="skill-tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="editorial-card-footer">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-action-link"
                  >
                    Visit Live Site <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <span className="mono-meta text-muted">
                    {stripProtocol(project.liveUrl)}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="honest-note-box">
            <div className="editorial-card-header">
              <div className="stack-xs">
                <span className="eyebrow eyebrow-violet">
                  UPCOMING EDUCATIONAL &amp; PRACTICE PROJECTS
                </span>
                <h3 className="editorial-card-title title-sm">
                  Backend Practice, Programming Cheat Sheets, Diagrams &amp; PDF Guides
                </h3>
              </div>
              <Link href="/projects" className="btn-secondary">
                Browse Categories <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <p className="editorial-card-body body-sm">
              Alongside live Netlify and Vercel deployments, the Projects page also showcases unpublished Node.js/Express.js practice builds, frontend experiments, and a dedicated Educational Resource architecture supporting PDFs, diagrams, and source examples.
            </p>
          </div>
        </div>
      </section>

      <section className="section container stack-xl">
        <div className="stack-md">
          <SectionHeading
            eyebrow={"12 // TOOLS & TECHNOLOGIES"}
            title="Daily Workflow &"
            highlight="Deployment Platforms"
            description="The core editor, version control, AI research aid, and hosting platforms supporting every build."
            accent="cyan"
          />

          <div className="grid-3">
            {toolShowcase.map((tool) => (
              <article className="editorial-card" key={tool.id}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <span className="eyebrow">{tool.categoryLabel}</span>
                    <span className="card-icon-box" aria-hidden="true">
                      <GitBranch size={17} />
                    </span>
                  </div>
                  <h3 className="editorial-card-title title-sm">{tool.name}</h3>
                  <p className="mono-meta text-accent">{tool.role}</p>
                  <p className="editorial-card-body body-sm">{tool.purpose}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="split-12">
          <article id="story" className="identity-panel col-span-7">
            <div className="stack-md">
              <span className="eyebrow">13 {"//"} DEVELOPMENT JOURNEY</span>
              <h2 className="section-title">
                From early tech curiosity to{" "}
                <span>building on the web.</span>
              </h2>
              <div className="timeline-list">
                {journeyHighlights.map((chapter) => (
                  <div
                    className="timeline-row timeline-row-compact"
                    key={chapter.number}
                  >
                    <span className="story-number story-number-sm">
                      {chapter.number}
                    </span>
                    <div className="stack-xs">
                      <h3 className="editorial-card-title title-sm">
                        {chapter.title}
                      </h3>
                      <p className="editorial-card-body body-sm">
                        {chapter.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="editorial-card-footer">
              <Link href="/story" className="btn-secondary">
                Read Full 12-Chapter Story{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article id="milestones" className="identity-panel col-span-5">
            <div className="stack-md">
              <span className="eyebrow eyebrow-turquoise">
                14 {"//"} PERSONAL MILESTONES
              </span>
              <h2 className="section-title title-lg">
                Verified <span>Progress</span>
              </h2>
              <div className="stack-sm">
                {milestoneHighlights.map((item) => (
                  <div className="project-detail-block" key={item.id}>
                    <div className="editorial-card-header">
                      <span className="eyebrow">
                        {item.number} {"//"} {item.categoryLabel}
                      </span>
                      <span className="status-badge status-completed">
                        {item.status}
                      </span>
                    </div>
                    <h3 className="editorial-card-title title-sm">{item.title}</h3>
                    <p className="body-sm text-secondary">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="editorial-card-footer">
              <Link href="/achievements" className="inline-action-link">
                Explore All Milestones &amp; Archive{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section section-band-alt">
        <div className="container stack-xl">
          <div className="home-pillars-grid">
            <article id="education" className="editorial-card">
              <div className="stack-md">
                <div className="editorial-card-header">
                  <span className="eyebrow">15 {"//"} EDUCATION PREVIEW</span>
                  <span className="card-icon-box" aria-hidden="true">
                    <GraduationCap size={20} />
                  </span>
                </div>
                <h2 className="editorial-card-title">
                  {education[0]?.institution || "Punjab College Chishtian"}
                </h2>
                <p className="editorial-card-body">
                  {education[0]?.summary}
                </p>
                <div className="chip-group">
                  <span className="tag-pill tag-pill-cyan">
                    {education[0]?.location}
                  </span>
                  <span className="tag-pill">Self-Directed Web Study</span>
                  <span className="tag-pill">Project-Based Practice</span>
                </div>
              </div>
              <div className="editorial-card-footer">
                <Link href="/education" className="inline-action-link">
                  Explore Education &amp; Learning{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article id="achievements" className="editorial-card">
              <div className="stack-md">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-violet">
                    16 {"//"} ACHIEVEMENTS PREVIEW
                  </span>
                  <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                    <Award size={20} />
                  </span>
                </div>
                <h2 className="editorial-card-title">
                  Real Work, Real Deployments, Zero Fabricated Claims
                </h2>
                <p className="editorial-card-body">
                  Every recorded accomplishment reflects authentic progress—establishing AS DEVELOPERS, shipping 3 live sites, expanding into backend practice, and preparing a scalable slot for upcoming verified certificates.
                </p>
                <div className="chip-group">
                  <span className="tag-pill tag-pill-turquoise">
                    3 Live Deployed Sites
                  </span>
                  <span className="tag-pill tag-pill-violet">
                    Certificates Archive Ready
                  </span>
                </div>
              </div>
              <div className="editorial-card-footer">
                <Link href="/achievements" className="inline-action-link">
                  View Achievements Archive{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>

          <div className="editorial-card editorial-card-lowest">
            <div className="split-12">
              <div className="col-span-6 stack-sm">
                <div className="inline-meta">
                  <span className="card-icon-box card-icon-box-turquoise" aria-hidden="true">
                    <Compass size={19} />
                  </span>
                  <span className="eyebrow eyebrow-turquoise">
                    17 {"//"} INTERESTS &amp; HOBBIES
                  </span>
                </div>
                <h2 className="section-title title-lg">
                  Curiosity in Code,{" "}
                  <span>Balance Away From the Screen</span>
                </h2>
                <p className="editorial-card-body">
                  Beyond web engineering, computer hardware, and mobile ecosystems, I enjoy staying active on the court and pitch with badminton and cricket.
                </p>
              </div>

              <div className="col-span-6 stack-md">
                <div className="chip-group">
                  {interests.map((item) => (
                    <span className="tag-pill tag-pill-cyan" key={item.id}>
                      {item.title}
                    </span>
                  ))}
                  <span className="tag-pill tag-pill-blue">Web Development</span>
                  <span className="tag-pill tag-pill-blue">Computer Technology</span>
                  <span className="tag-pill tag-pill-violet">Mobile Technology</span>
                </div>
                <div>
                  <Link href="/interests" className="btn-secondary">
                    Explore Interests &amp; Balance{" "}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid-3">
            <article className="editorial-card editorial-card-accent-cyan">
              <div className="stack-sm">
                <span className="eyebrow">18 {"//"} {shortTermGoals.eyebrow}</span>
                <h3 className="editorial-card-title">{shortTermGoals.title}</h3>
                <ul className="list-clean">
                  {shortTermGoals.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="editorial-card-footer">
                <Link href="/goals" className="inline-action-link">
                  View Active Priorities{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="editorial-card editorial-card-accent-blue">
              <div className="stack-sm">
                <span className="eyebrow eyebrow-blue">
                  19 {"//"} {longTermGoals.eyebrow}
                </span>
                <h3 className="editorial-card-title">{longTermGoals.title}</h3>
                <ul className="list-clean">
                  {longTermGoals.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="editorial-card-footer">
                <Link href="/goals" className="inline-action-link">
                  Explore Career Roadmap{" "}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="editorial-card editorial-card-accent-violet">
              <div className="stack-sm">
                <span className="eyebrow eyebrow-violet">
                  20 {"//"} FUTURE VISION
                </span>
                <h3 className="editorial-card-title">
                  Earning Full-Stack Developer &amp; Learning Ecosystem
                </h3>
                <p className="editorial-card-body body-sm">
                  Growing {siteConfig.profile.brand} into a dependable personal studio delivering production full-stack web solutions while sharing open, practical programming guides for learners.
                </p>
              </div>
              <div className="editorial-card-footer">
                <Link href="/goals" className="inline-action-link">
                  Read Full Vision <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section container stack-xl">
        <div className="brand-showcase">
          <div className="stack-md">
            <div className="brand-showcase-header">
              <BrandLogo variant="showcase" />
              <div className="stack-xs">
                <span className="eyebrow">21 {"//"} IDENTITY &amp; COLLABORATION</span>
                <h2 className="section-title">
                  {siteConfig.profile.name} &amp;{" "}
                  <span>{siteConfig.profile.brand}</span>
                </h2>
              </div>
            </div>
            <p className="editorial-card-body">
              Open to web project discussions, frontend or full-stack learning collaborations, feedback on live websites, and connecting directly in English or Urdu.
            </p>
            <div className="chip-group">
              <span className="tag-pill tag-pill-cyan">
                <MapPin size={12} aria-hidden="true" /> {siteConfig.contact.location}
              </span>
              <span className="tag-pill tag-pill-blue">
                <BookOpen size={12} aria-hidden="true" /> English &amp; Urdu
              </span>
            </div>
          </div>

          <div className="stack-sm">
            <div className="contact-channel-card">
              <span className="card-icon-box" aria-hidden="true">
                <Mail size={18} />
              </span>
              <div className="stack-xs">
                <span className="contact-item-label">Direct Email</span>
                <a
                  href={getGmailComposeUrl(siteConfig.contact.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="contact-channel-card">
              <span className="card-icon-box card-icon-box-turquoise" aria-hidden="true">
                <MessageSquare size={18} />
              </span>
              <div className="stack-xs">
                <span className="contact-item-label">WhatsApp</span>
                <a
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </div>

            <div className="contact-channel-card">
              <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                <GitBranch size={18} />
              </span>
              <div className="stack-xs">
                <span className="contact-item-label">GitHub Profile</span>
                <a
                  href={siteConfig.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-action-link"
                >
                  {stripGithubOrigin(siteConfig.profile.github)}
                </a>
              </div>
            </div>
          </div>
        </div>

        <CtaBanner
          eyebrow={"22 // READY TO COLLABORATE"}
          title="Think. Create."
          highlight="Build Together."
          description={`Reach out via email at ${siteConfig.contact.email}, start a WhatsApp conversation, or visit the Contact page to prepare a message directly.`}
        >
          <Link href="/contact" className="btn-primary">
            <Mail size={16} aria-hidden="true" />
            Get In Touch
          </Link>
          <Link href="/projects" className="btn-secondary">
            Explore Projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
