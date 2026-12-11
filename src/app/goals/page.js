import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import { goalHorizonGroups, goalRoadmap } from "@/data/content/goals";
import siteConfig from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";
import {
  Target,
  Layers,
  Sparkles,
  Compass,
  Code2,
  Server,
  Braces,
  BookOpen,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

export const metadata = createMetadata({
  title: "Goals & Future Vision",
  description:
    "Strategic roadmap, full-stack ambitions, and long-term vision of ARSLAN SAHIL under AS DEVELOPERS.",
  path: "/goals",
});

const roadmapIcons = {
  "01": Compass,
  "02": Code2,
  "03": Server,
  "04": Layers,
  "05": Braces,
  "06": BookOpen,
  "07": Sparkles,
  "08": TrendingUp,
  "09": Target,
  "10": Compass,
};

const statusPillMap = {
  "Active Focus": "status-badge status-completed",
  "In Progress": "status-badge status-in-progress",
  Ongoing: "status-badge status-learning",
  Planned: "status-badge status-planned",
  "Core Ambition": "status-badge status-completed",
  Vision: "status-badge status-learning",
};

export default function GoalsPage() {
  const [shortTerm, longTerm] = goalHorizonGroups;

  return (
    <main>
      <PageHeader
        eyebrow="STRATEGIC ROADMAP // GOALS & VISION"
        title="Goals &"
        highlight="Future Vision"
        description="A milestone-driven roadmap outlining my current engineering focus, frontend and backend goals, educational resource plans, and career ambition to become an earning full-stack web developer—without artificial completion percentages."
        pills={[
          "Frontend & React.js",
          "Node.js & Express.js",
          "Practical Full-Stack Apps",
          "Earning Full-Stack Web Developer",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">PRIMARY CAREER AMBITION</span>
            <span className="editorial-card-title title-sm">
              {siteConfig.profile.careerGoal}
            </span>
            <p className="body-sm text-secondary">
              Built step by step through practical projects, honest milestones, and consistent effort under {siteConfig.profile.brand}.
            </p>
          </div>
        }
      />

      <section className="container page-body">
        <div className="statement-band">
          <div className="stack-sm">
            <span className="eyebrow">01 {"//"} PRIMARY AMBITION</span>
            <h2 className="statement-quote">
              Becoming an earning{" "}
              <span>full-stack web developer.</span>
            </h2>
            <p className="editorial-card-body">
              I approach this ambition systematically—combining responsive frontend craft, reliable server-side Node.js and Express.js logic, disciplined Git workflows, and meaningful project releases under {siteConfig.profile.brand}.
            </p>
          </div>

          <div className="stack-sm">
            <div className="project-detail-block">
              <span className="eyebrow">{shortTerm.eyebrow}</span>
              <ul className="list-clean">
                {shortTerm.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="project-detail-block">
              <span className="eyebrow eyebrow-violet">{longTerm.eyebrow}</span>
              <ul className="list-clean">
                {longTerm.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"02 // 10-STAGE STRATEGIC ROADMAP"}
            title="What I Am Actively"
            highlight="Working Toward"
            description="Every phase reflects qualitative progress states rather than fabricated completion numbers or premature claims."
            accent="blue"
          />

          <div className="grid-2">
            {goalRoadmap.map((goal) => {
              const Icon = roadmapIcons[goal.number] || Target;
              const statusClass =
                statusPillMap[goal.status] || "status-badge status-unpublished";
              const isPrimaryGoal = goal.number === "09";

              return (
                <article
                  className={`editorial-card ${
                    isPrimaryGoal
                      ? "editorial-card-lowest editorial-card-accent-cyan"
                      : ""
                  }`}
                  key={goal.number}
                >
                  <div className="stack-md">
                    <div className="editorial-card-header">
                      <div className="stack-xs">
                        <span className="goal-number">{goal.number}</span>
                        <span className="eyebrow">{goal.area}</span>
                      </div>
                      <span className="card-icon-box" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                    </div>

                    <div className="stack-xs">
                      <h3 className="editorial-card-title">{goal.title}</h3>
                      <p className="editorial-card-body">{goal.description}</p>
                    </div>

                    <div className="project-detail-block">
                      <span className="identity-meta-label">Key Milestones</span>
                      <ul className="list-clean">
                        {goal.milestones.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="editorial-card-footer">
                    <span className={statusClass}>{goal.status}</span>
                    <span className="mono-meta text-muted">
                      Stage {goal.number}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <Braces size={14} aria-hidden="true" /> CLOSING STATEMENT
            </>
          }
          title="Think. Create."
          highlight="Improve."
          description="Lasting capability comes from curiosity, honest self-assessment, and consistent execution every single day."
        >
          <Link href="/contact" className="btn-primary">
            Get In Touch <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Projects
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
