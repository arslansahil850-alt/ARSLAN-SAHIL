import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillsExplorer from "@/components/skills/SkillsExplorer";
import skills, {
  skillCategories,
  detailedTechnologies,
  stackPipelineNodes,
} from "@/data/skills";
import { createMetadata } from "@/lib/seo/metadata";
import {
  ArrowUpRight,
  Code2,
  Palette,
  Server,
  GitBranch,
  Globe,
  Layers,
  BookOpen,
} from "lucide-react";

export const metadata = createMetadata({
  title: "Skills & Technologies",
  description:
    "Comprehensive technical stack showcase of ARSLAN SAHIL across frontend, backend, web fundamentals, tools, and cloud deployment.",
  path: "/skills",
});

const categoryIcons = {
  1: Code2,
  2: Palette,
  3: Server,
  4: GitBranch,
  5: Globe,
  6: Layers,
};

export default function SkillsPage() {
  const digitalExplorationGroup = skills.find((s) => s.id === 6);

  return (
    <main>
      <PageHeader
        eyebrow="TECHNICAL STACK // CAPABILITIES"
        title="Technologies,"
        highlight="Tools & Architecture"
        description="A structured deep-dive into every technology and tool I work with—organized by engineering layer with purpose, concepts, practical usage, project links, and stack connections. Zero arbitrary percentages or inflated mastery ratings."
        pills={[
          "HTML5 & CSS3",
          "JavaScript & React.js",
          "Node.js & Express.js",
          "Git & GitHub",
          "VS Code · Vercel · Netlify · ChatGPT",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">STACK TRANSPARENCY</span>
            <p className="body-sm text-secondary">
              {detailedTechnologies.length} core technologies and developer tools mapped directly to real builds, core concepts, and cross-stack relationships.
            </p>
            <Link href="/projects" className="inline-action-link">
              See Applied Projects <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="container page-body">
        <div className="stack-md">
          <SectionHeading
            eyebrow={"01 // FULL-STACK ARCHITECTURE FLOW"}
            title="How My Stack"
            highlight="Connects Together"
            description="Every technology serves a clear role across markup, styling, client interactivity, server logic, version control, and live hosting."
          />

          <div className="architecture-diagram">
            {stackPipelineNodes.map((node) => (
              <div className="architecture-node" key={node.step}>
                <span className="eyebrow">
                  {node.step} {"//"} {node.eyebrow}
                </span>
                <h2 className="architecture-node-title">{node.title}</h2>
                <p className="architecture-node-body">{node.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"02 // ORGANIZED CATEGORIES"}
            title="Stack Domains &"
            highlight="Core Capabilities"
            description="Five structured engineering categories plus active digital exploration domains."
            accent="blue"
          />

          <div className="grid-3">
            {skills.map((group) => {
              const Icon = categoryIcons[group.id] || Code2;
              return (
                <article className="editorial-card" key={group.id}>
                  <div className="stack-sm">
                    <div className="editorial-card-header">
                      <span className="eyebrow">
                        CATEGORY {String(group.id).padStart(2, "0")}
                      </span>
                      <span className="card-icon-box" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="editorial-card-title title-sm">{group.title}</h3>
                    <p className="editorial-card-body body-sm">
                      {group.description}
                    </p>
                  </div>
                  <div className="chip-group">
                    {group.items.map((item) => (
                      <span className="tag-pill tag-pill-cyan" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"03 // INDIVIDUAL TECHNOLOGY DEEP-DIVES"}
            title="Detailed Breakdown Across"
            highlight="All 12 Technologies & Tools"
            description="Filter by stack category to inspect the purpose, core concepts, practical usage, related projects, and ecosystem connections for each technology."
            accent="violet"
          />

          <SkillsExplorer
            categories={skillCategories}
            technologies={detailedTechnologies}
          />
        </div>

        {digitalExplorationGroup && (
          <div className="statement-band">
            <div className="stack-sm">
              <span className="eyebrow">
                <BookOpen size={14} aria-hidden="true" /> 04 {"//"}{" "}
                {digitalExplorationGroup.title}
              </span>
              <h2 className="statement-quote">
                Steady practical building over{" "}
                <span>arbitrary ratings.</span>
              </h2>
              <p className="editorial-card-body">
                Alongside core web technologies, I actively explore computer hardware workflows, mobile interface ergonomics, and digital creativity—applying practical skills directly inside real websites and projects.
              </p>
            </div>

            <div className="stack-sm">
              <span className="identity-meta-label">Broader Focus Areas</span>
              <div className="chip-group">
                {digitalExplorationGroup.items.map((item) => (
                  <span className="tag-pill tag-pill-violet" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <Link href="/interests" className="inline-action-link mt-sm">
                Explore Technology Interests{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        <CtaBanner
          eyebrow="NEXT STEP"
          title="See these technologies"
          highlight="in real builds."
          description="Browse my live Netlify and Vercel deployments, local backend practice builds, and upcoming educational resources."
        >
          <Link href="/projects" className="btn-primary">
            View Projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            Discuss a Project
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
