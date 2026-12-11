import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectsExplorer from "@/components/projects/ProjectsExplorer";
import ProjectsFilterBar from "@/components/projects/ProjectsFilterBar";
import { ProjectsFilterProvider } from "@/components/projects/ProjectsFilterContext";
import SpotlightProjectCard from "@/components/projects/SpotlightProjectCard";
import ResourcesExplorer from "@/components/projects/ResourcesExplorer";
import projects, {
  curatedProjects,
  projectCategories,
  projectPrinciples,
  interactiveProjects,
  backendJourneyPhases,
  projectsHubConfig,
} from "@/data/projects";
import educationalResources, {
  resourceTracks,
  resourceFormats,
} from "@/data/content/resources";
import siteConfig from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";
import { stripProtocol } from "@/lib/format";
import {
  ArrowUpRight,
  Layers,
  Code2,
  Globe,
  Mail,
  FolderGit2,
  Compass,
  Server,
} from "lucide-react";

export const metadata = createMetadata({
  title: "My Projects & Educational Resources",
  description:
    "Explore curated frontend projects, interactive web tools, a 6-phase backend learning journey, Projects Hub, and upcoming educational programming resources by ARSLAN SAHIL.",
  path: "/projects",
});

const principleIcons = [Code2, Layers, Globe];

export default function ProjectsPage() {
  const featured = projects[0];

  return (
    <main>
      <ProjectsFilterProvider
        projects={curatedProjects}
        categories={projectCategories}
      >
        <ProjectsFilterBar />
        <PageHeader
        eyebrow="PORTFOLIO & OPEN LEARNING // DIGITAL WORK"
        title="Projects &"
        highlight="Learning Journey"
        description="Explore my curated frontend websites deployed on Vercel and Netlify, interactive web utilities, a 6-phase backend engineering learning roadmap, and the wider Projects Hub collection."
        pills={[
          "Frontend Websites",
          "Interactive Web Apps",
          "6-Phase Backend Journey",
          "Projects Hub",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">PORTFOLIO INDEX SUMMARY</span>
            <div className="identity-meta-list no-divider">
              <div className="identity-meta-item">
                <span className="identity-meta-label">Curated Projects</span>
                <span className="identity-meta-value text-accent">
                  {String(curatedProjects.length).padStart(2, "0")} Live Builds
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Interactive Apps</span>
                <span className="identity-meta-value">
                  {String(interactiveProjects.length).padStart(2, "0")} Tools
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Backend Journey</span>
                <span className="identity-meta-value">
                  {String(backendJourneyPhases.length).padStart(2, "0")} Phases
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Resource Kits</span>
                <span className="identity-meta-value">
                  {String(educationalResources.length).padStart(2, "0")} Guides
                </span>
              </div>
            </div>
          </div>
        }
      />

      <section className="container page-body">
        {featured && (
          <div className="stack-md">
            <SectionHeading
              eyebrow={"01 // FEATURED SPOTLIGHT"}
              title="Primary Live"
              highlight="Frontend Showcase"
              description="Featured hospitality web interface deployed on Vercel, highlighting clean typography, visual layout structure, and responsive navigation."
            />

            <SpotlightProjectCard project={featured} />
          </div>
        )}

        <div className="stack-md" id="curated-projects">
          <SectionHeading
            eyebrow={"02 // CURATED PROJECTS COLLECTION"}
            title="Selected Web Builds &"
            highlight="Interactive Applications"
            description="Filter across the complete curated collection of frontend websites and interactive browser utilities. Selecting a category shows every matching build with verified previews and links."
            accent="blue"
          />

          <ProjectsExplorer />
        </div>

        <div className="stack-lg" id="backend-journey">
          <SectionHeading
            eyebrow={"04 // STRUCTURED LEARNING ROADMAP"}
            title="Backend Development"
            highlight="Journey"
            description="A progressive 6-phase backend learning curriculum rather than six separate commercial products—tracing my step-by-step practice from JavaScript foundations and Express APIs to MongoDB, authentication, security, and production systems."
            accent="violet"
          />

          <div className="timeline-spine">
            {backendJourneyPhases.map((phase) => (
              <article className="timeline-spine-item backend-journey-item" key={phase.id}>
                <div className="backend-journey-grid">
                  <div className="project-visual-frame has-screenshot">
                    <Image
                      src={phase.screenshot}
                      alt={`${phase.title} learning hub preview`}
                      fill
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 420px"
                      className="project-visual-screenshot"
                    />
                  </div>

                  <div className="stack-md">
                    <div className="editorial-card-header">
                      <div className="inline-meta">
                        <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                          <Server size={18} />
                        </span>
                        <div className="stack-xs">
                          <span className="eyebrow eyebrow-violet">
                            PHASE {phase.phase} {"//"} {phase.subtitle}
                          </span>
                          <h3 className="editorial-card-title">{phase.title}</h3>
                        </div>
                      </div>
                      <span className="status-badge status-learning">
                        Learning Phase
                      </span>
                    </div>

                    <p className="editorial-card-body body-sm">{phase.description}</p>

                    <div className="chip-group">
                      {phase.technologies.map((tech) => (
                        <span className="tag-pill tag-pill-violet" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="editorial-card-footer">
                      <div className="action-row">
                        <a
                          href={phase.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary"
                        >
                          Live Phase <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                        <a
                          href={phase.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary"
                        >
                          GitHub <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                      <span className="mono-meta text-muted">
                        {stripProtocol(phase.liveUrl)}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <section className="projects-hub-showcase" id="projects-hub">
          <div className="projects-hub-grid">
            <div className="stack-md">
              <span className="eyebrow eyebrow-turquoise">
                <Compass size={14} aria-hidden="true" /> {projectsHubConfig.eyebrow}
              </span>
              <h2 className="section-title">
                {projectsHubConfig.heading}
              </h2>
              <p className="editorial-card-body">
                {projectsHubConfig.description}
              </p>

              <div className="chip-group">
                {projectsHubConfig.highlights.map((item) => (
                  <span className="tag-pill tag-pill-cyan" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="action-row mt-sm">
                <a
                  href={projectsHubConfig.primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  {projectsHubConfig.ctaLabel}{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <span className="mono-meta text-muted">
                  {stripProtocol(projectsHubConfig.primaryUrl)}
                </span>
              </div>
            </div>

            <div className="project-visual-frame has-screenshot">
              <Image
                src={projectsHubConfig.screenshot}
                alt="Projects Hub live website preview"
                fill
                unoptimized
                sizes="(max-width: 960px) 100vw, 560px"
                className="project-visual-screenshot"
              />
            </div>
          </div>
        </section>

        <ResourcesExplorer
          resources={educationalResources}
          resourceTracks={resourceTracks}
        />

        <div className="stack-md">
          <SectionHeading
            eyebrow={"05 // RESOURCE COVERAGE MATRIX"}
            title="Comprehensive Educational"
            highlight="Material Types"
            description="Centralized data support ready for downloadable PDF tutorials, diagrams, exercises, and source code examples as they are published."
            accent="violet"
          />

          <div className="bento-4">
            {resourceFormats.map((format, idx) => (
              <article className="editorial-card" key={format}>
                <div className="stack-xs">
                  <span className="eyebrow">
                    {String(idx + 1).padStart(2, "0")} {"//"} FORMAT
                  </span>
                  <h3 className="editorial-card-title title-sm">{format}</h3>
                  <p className="body-sm text-secondary">
                    Structured under Frontend, Backend, and Full-Stack learning tracks.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"06 // DESIGN & ENGINEERING PRINCIPLES"}
            title="How Every Project Is"
            highlight="Structured & Shared"
          />

          <div className="grid-3">
            {projectPrinciples.map((item, idx) => {
              const Icon = principleIcons[idx] || Code2;
              return (
                <article className="editorial-card" key={item.title}>
                  <div className="stack-sm">
                    <span className="card-icon-box" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <h3 className="editorial-card-title title-sm">{item.title}</h3>
                    <p className="editorial-card-body body-sm">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <FolderGit2 size={14} aria-hidden="true" /> SOURCE &amp; COLLABORATION
            </>
          }
          title="Explore repositories on"
          highlight="GitHub or collaborate."
          description="New practical builds, backend learning phases, and downloadable learning guides are added cleanly through centralized data modules. Follow my work on GitHub or reach out directly."
        >
          <a
            href={siteConfig.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            GitHub Profile <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <Link href="/contact" className="btn-secondary">
            <Mail size={16} aria-hidden="true" />
            Get In Touch
          </Link>
        </CtaBanner>
      </section>
      </ProjectsFilterProvider>
    </main>
  );
}
