import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import BrandLogo from "@/components/ui/BrandLogo";
import siteConfig from "@/config/site";
import { detailedTechnologies } from "@/data/skills";
import { createMetadata } from "@/lib/seo/metadata";
import { stripGithubOrigin } from "@/lib/format";
import {
  ArrowUpRight,
  MapPin,
  Globe,
  Code2,
  Sparkles,
  Wrench,
  Target,
  Cpu,
  Smartphone,
  Compass,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

export const metadata = createMetadata({
  title: "About Me",
  description: "Detailed personal profile of ARSLAN SAHIL and AS DEVELOPERS.",
  path: "/about",
});

const stackTechnologies = detailedTechnologies.filter((t) =>
  ["html5", "css3", "javascript", "reactjs", "nodejs", "expressjs"].includes(t.id)
);

const workflowTools = detailedTechnologies.filter((t) =>
  ["vscode", "git", "github", "vercel", "netlify", "chatgpt"].includes(t.id)
);

const portfolioLinks = [
  { href: "/skills", title: "Skills & Technical Stack", desc: "12 technology deep-dives across frontend, backend, and workflow tools." },
  { href: "/projects", title: "Projects & Learning Kits", desc: "Live deployments, practice builds, and educational resource architecture." },
  { href: "/story", title: "My Development Story", desc: "12 chapters tracing curiosity, code practice, and direction." },
  { href: "/education", title: "Education & Study", desc: "Punjab College Chishtian alongside self-directed engineering habits." },
  { href: "/achievements", title: "Achievements & Milestones", desc: "Verified milestones and expandable certificates archive." },
  { href: "/goals", title: "Goals & Future Vision", desc: "Roadmap toward becoming an earning full-stack web developer." },
  { href: "/interests", title: "Interests & Balance", desc: "Tech domains, digital creativity, badminton, and cricket." },
  { href: "/contact", title: "Contact & Collaboration", desc: "Direct email, WhatsApp, GitHub, and collaboration inquiry form." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader
        eyebrow="ABOUT ME // PERSONAL PROFILE"
        title="Building on the web with"
        highlight="clarity and purpose."
        description={`I am ${siteConfig.profile.name}, working under ${siteConfig.profile.brand} from ${siteConfig.profile.location}. Fluent in ${siteConfig.profile.languages.join(" and ")}, I focus on responsive frontend craft, server-side JavaScript fundamentals, and turning digital ideas into reliable web projects.`}
        pills={[
          siteConfig.profile.location,
          siteConfig.profile.languages.join(" & "),
          siteConfig.profile.institution,
          siteConfig.profile.brand,
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">QUICK PROFILE SNAPSHOT</span>
            <div className="identity-meta-item">
              <span className="identity-meta-label">Identity</span>
              <span className="identity-meta-value">
                {siteConfig.profile.name} · {siteConfig.profile.brand}
              </span>
            </div>
            <div className="identity-meta-item">
              <span className="identity-meta-label">Primary Career Focus</span>
              <span className="identity-meta-value">
                {siteConfig.profile.careerGoal}
              </span>
            </div>
            <a
              href={siteConfig.profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              GitHub: {stripGithubOrigin(siteConfig.profile.github)}{" "}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        }
      />

      <section className="container page-body">
        <div className="split-12">
          <article className="identity-panel col-span-7">
            <div className="stack-md">
              <div className="editorial-card-header brand-identity-header">
                <div>
                  <span className="eyebrow">01 {"//"} WHO I AM</span>
                  <h2 className="section-title mt-sm">
                    {siteConfig.profile.name} ·{" "}
                    <span>{siteConfig.profile.brand}</span>
                  </h2>
                </div>
                <BrandLogo variant="showcase" />
              </div>

              <p className="editorial-card-body">
                I am a web developer and technology enthusiast based in {siteConfig.profile.location}. Outside the classroom at {siteConfig.profile.institution}, I dedicate my energy to designing responsive web layouts, writing structured JavaScript and React.js components, and building backend routes with Node.js and Express.js.
              </p>

              <p className="editorial-card-body">
                {siteConfig.profile.brand} represents my personal engineering studio identity—a cohesive space where I organize live web hubs, document practical technical concepts, and work steadily toward becoming an earning full-stack web developer.
              </p>
            </div>

            <div className="identity-meta-list">
              <div className="identity-meta-tile">
                <span className="identity-meta-label">Location</span>
                <span className="identity-meta-value inline-meta">
                  <MapPin size={15} className="inline-meta-icon" aria-hidden="true" />
                  {siteConfig.profile.location}
                </span>
              </div>
              <div className="identity-meta-tile">
                <span className="identity-meta-label">Languages</span>
                <span className="identity-meta-value inline-meta">
                  <Globe size={15} className="inline-meta-icon" aria-hidden="true" />
                  {siteConfig.profile.languages.join(" & ")}
                </span>
              </div>
              <div className="identity-meta-tile">
                <span className="identity-meta-label">Institution</span>
                <span className="identity-meta-value inline-meta">
                  <GraduationCap size={15} className="inline-meta-icon" aria-hidden="true" />
                  {siteConfig.profile.institution}
                </span>
              </div>
              <div className="identity-meta-tile">
                <span className="identity-meta-label">Personal Brand</span>
                <span className="identity-meta-value">
                  {siteConfig.profile.brand}
                </span>
              </div>
            </div>
          </article>

          <aside className="identity-panel col-span-5">
            <div className="stack-md">
              <span className="eyebrow eyebrow-violet">
                02 {"//"} TECHNOLOGY &amp; DIGITAL CREATIVITY
              </span>
              <h2 className="editorial-card-title title-md">
                Where Technical Logic Meets Visual Presentation
              </h2>
              <p className="editorial-card-body">
                My relationship with technology began with curiosity about how digital interfaces behave and how software turns ideas into interactive tools. Digital creativity gives structure and visual clarity to code—ensuring websites are readable, atmospheric, and intuitive rather than purely mechanical.
              </p>
              <div className="project-detail-block">
                <span className="identity-meta-label">Bilingual Clarity</span>
                <p className="body-sm text-secondary">
                  Communicating effectively in both English and Urdu allows me to read international documentation, collaborate online, and plan educational resources accessible to local and global learners alike.
                </p>
              </div>
              <div className="project-detail-block">
                <span className="identity-meta-label">Chishtian Roots, Global Web</span>
                <p className="body-sm text-secondary">
                  Working from Chishtian, Punjab, Pakistan demonstrates that consistent discipline and open web standards enable anyone to publish live digital projects worldwide.
                </p>
              </div>
            </div>
          </aside>
        </div>

        <div className="stack-lg">
          <SectionHeading
            eyebrow={"03 // INTERESTS ACROSS TECHNOLOGY"}
            title="Web, Computer, Mobile &"
            highlight="Creative Focus"
            description="Four connected technical interests that guide what I explore and build every day."
            accent="turquoise"
          />

          <div className="grid-2">
            <article className="editorial-card editorial-card-accent-cyan">
              <div className="stack-sm">
                <div className="editorial-card-header">
                  <span className="eyebrow">WEB DEVELOPMENT INTERESTS</span>
                  <span className="card-icon-box" aria-hidden="true">
                    <Code2 size={18} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Frontend Craft &amp; Full-Stack Web Architecture
                </h3>
                <p className="editorial-card-body">
                  Building semantic HTML5 structures, responsive CSS3 layout systems, interactive JavaScript features, React.js component hierarchies, and Express.js backend endpoints connected cleanly end-to-end.
                </p>
              </div>
            </article>

            <article className="editorial-card editorial-card-accent-blue">
              <div className="stack-sm">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-blue">
                    COMPUTER TECHNOLOGY INTERESTS
                  </span>
                  <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                    <Cpu size={18} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Hardware, Operating Systems &amp; Workstations
                </h3>
                <p className="editorial-card-body">
                  Following how computer hardware, system architecture, local runtimes, and structured developer workspaces inside VS Code work together to keep coding efficient and reliable.
                </p>
              </div>
            </article>

            <article className="editorial-card">
              <div className="stack-sm">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-turquoise">
                    MOBILE TECHNOLOGY INTERESTS
                  </span>
                  <span className="card-icon-box card-icon-box-turquoise" aria-hidden="true">
                    <Smartphone size={18} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Mobile Ecosystems &amp; Responsive Ergonomics
                </h3>
                <p className="editorial-card-body">
                  Observing how smartphone interfaces, touch targets, viewport breakpoints, and mobile-first layouts ensure web projects feel natural on phones as well as widescreen desktops.
                </p>
              </div>
            </article>

            <article className="editorial-card editorial-card-accent-violet">
              <div className="stack-sm">
                <div className="editorial-card-header">
                  <span className="eyebrow eyebrow-violet">
                    DIGITAL CREATIVITY
                  </span>
                  <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                    <Sparkles size={18} />
                  </span>
                </div>
                <h3 className="editorial-card-title">
                  Visual Hierarchy &amp; Educational Diagrams
                </h3>
                <p className="editorial-card-body">
                  Combining deep-surface palettes, clean typography, interactive layout compositions, and structured visual learning materials that explain programming concepts clearly.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="statement-band">
          <div className="stack-sm">
            <span className="eyebrow">04 {"//"} WORKING APPROACH</span>
            <h2 className="statement-quote">
              Practical problem solving over{" "}
              <span>rushed shortcuts.</span>
            </h2>
            <p className="editorial-card-body">
              Whether structuring a multi-page website or writing Express.js routes, I rely on systematic decomposition, real browser and terminal verification, and clean version history.
            </p>
          </div>

          <div className="stack-sm">
            {siteConfig.profile.workingApproach.map((step) => (
              <div className="project-detail-block" key={step.number}>
                <span className="eyebrow">
                  {step.number} {"//"} {step.title}
                </span>
                <p className="body-sm text-secondary">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <article className="editorial-card">
            <div className="stack-md">
              <div className="editorial-card-header">
                <div>
                  <span className="eyebrow">05 {"//"} TECHNOLOGIES I WORK WITH</span>
                  <h2 className="editorial-card-title mt-xs">
                    Core Development Stack
                  </h2>
                </div>
                <span className="card-icon-box" aria-hidden="true">
                  <Code2 size={18} />
                </span>
              </div>
              <p className="editorial-card-body">
                Core web languages, UI frameworks, and server-side technologies used across my projects and practice builds.
              </p>
              <div className="chip-group">
                {stackTechnologies.map((tech) => (
                  <span className="tag-pill tag-pill-cyan" key={tech.id}>
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="editorial-card-footer">
              <Link href="/skills" className="inline-action-link">
                Explore Full Technical Stack{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="editorial-card">
            <div className="stack-md">
              <div className="editorial-card-header">
                <div>
                  <span className="eyebrow eyebrow-blue">
                    06 {"//"} TOOLS I USE DAILY
                  </span>
                  <h2 className="editorial-card-title mt-xs">
                    Workflow &amp; Cloud Ecosystem
                  </h2>
                </div>
                <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                  <Wrench size={18} />
                </span>
              </div>
              <p className="editorial-card-body">
                Reliable tools for writing clean code, managing Git history, researching solutions, and publishing sites live.
              </p>
              <div className="chip-group">
                {workflowTools.map((tool) => (
                  <span className="tag-pill tag-pill-blue" key={tool.id}>
                    {tool.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="editorial-card-footer">
              <Link href="/skills" className="inline-action-link">
                Inspect Tools &amp; Workflow{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>

        <div className="stack-lg">
          <SectionHeading
            eyebrow={"07 // VALUES & PROFESSIONAL MINDSET"}
            title="Principles That Guide"
            highlight="My Work"
            description="The personal standards behind how I build, communicate, and continue growing."
            accent="violet"
          />

          <div className="grid-2">
            {siteConfig.profile.values.map((val) => (
              <article className="editorial-card" key={val.title}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <h3 className="editorial-card-title title-sm">{val.title}</h3>
                    <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                      <ShieldCheck size={17} />
                    </span>
                  </div>
                  <p className="editorial-card-body body-sm">{val.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="stack-lg">
          <SectionHeading
            eyebrow={"08 // EXPLORE THE PORTFOLIO"}
            title="Related Portfolio"
            highlight="Sections"
            description="Navigate directly to any section of the AS DEVELOPERS portfolio."
            accent="cyan"
          />

          <div className="bento-4">
            {portfolioLinks.map((item) => (
              <Link href={item.href} className="editorial-card" key={item.href}>
                <div className="stack-xs">
                  <div className="editorial-card-header">
                    <span className="card-icon-box" aria-hidden="true">
                      <Compass size={16} />
                    </span>
                    <ArrowUpRight size={16} className="text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="editorial-card-title title-sm">{item.title}</h3>
                  <p className="editorial-card-body body-sm">{item.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <Target size={14} aria-hidden="true" /> VISION FOR THE FUTURE
            </>
          }
          title="Working toward becoming an"
          highlight="earning full-stack web developer."
          description="Explore my published websites, inspect the technologies I work with, or get in touch directly to discuss projects and ideas."
        >
          <Link href="/goals" className="btn-primary">
            Explore Goals Roadmap
          </Link>
          <Link href="/contact" className="btn-secondary">
            Get In Touch
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
