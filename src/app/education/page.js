import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import education, {
  educationPillars,
  learningMethodology,
  studyResources,
  technicalSubjects,
  futureLearningPlans,
} from "@/data/content/education";
import { createMetadata } from "@/lib/seo/metadata";
import {
  GraduationCap,
  Code2,
  Compass,
  BookOpen,
  Layers,
  MapPin,
  ArrowUpRight,
  Cpu,
} from "lucide-react";

export const metadata = createMetadata({
  title: "Education & Continuous Learning",
  description:
    "Educational background at Punjab College Chishtian alongside self-directed web development, programming fundamentals, and future technical study plans.",
  path: "/education",
});

const pillarIcons = [Cpu, Code2, BookOpen];

export default function EducationPage() {
  return (
    <main>
      <PageHeader
        eyebrow="EDUCATION & STUDY // LEARNING BACKGROUND"
        title="Education &"
        highlight="Continuous Learning"
        description="Combining formal studies at Punjab College Chishtian with dedicated self-directed software engineering, programming fundamentals, and practical project-based building."
        pills={[
          "Punjab College Chishtian",
          "Chishtian, Punjab, Pakistan",
          "Project-Based Practice",
          "Self-Directed Study",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">LEARNING PHILOSOPHY</span>
            <p className="body-sm text-secondary">
              Pairing academic discipline with consistent daily engineering in VS Code—building real websites and documenting technical concepts clearly.
            </p>
            <Link href="/skills" className="inline-action-link">
              Inspect Technical Stack <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="container page-body">
        {education.map((item) => (
          <article className="brand-showcase" key={item.id}>
            <div className="stack-md">
              <span className="eyebrow">01 {"//"} EDUCATIONAL BACKGROUND</span>
              <h2 className="section-title mb-0">
                <span>{item.institution}</span>
              </h2>
              <p className="editorial-card-body">{item.summary}</p>
              <div className="chip-group">
                <span className="tag-pill tag-pill-cyan">
                  <MapPin size={12} aria-hidden="true" /> {item.location}
                </span>
                <span className="tag-pill tag-pill-blue">
                  Academic Foundation
                </span>
              </div>
            </div>

            <div className="brand-showcase-row">
              <span
                className="card-icon-box card-icon-box-lg"
                aria-hidden="true"
              >
                <GraduationCap size={28} />
              </span>
              <div className="stack-xs">
                <span className="identity-meta-label">Confirmed Institution</span>
                <span className="editorial-card-title title-md">
                  {item.institution}
                </span>
                <span className="mono-meta text-accent">{item.location}</span>
              </div>
            </div>
          </article>
        ))}

        <div className="stack-md">
          <SectionHeading
            eyebrow={"02 // TECHNICAL & WEB STUDY AREAS"}
            title="Technology, Web &"
            highlight="Programming Fundamentals"
            description="Focused areas where formal study habits meet independent software development."
            accent="blue"
          />

          <div className="grid-3">
            {educationPillars.map((pillar, index) => {
              const Icon = pillarIcons[index] || Code2;
              return (
                <article className="editorial-card" key={pillar.id}>
                  <div className="stack-sm">
                    <div className="editorial-card-header">
                      <span className="eyebrow">{pillar.eyebrow}</span>
                      <span className="card-icon-box" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="editorial-card-title title-sm">
                      {pillar.title}
                    </h3>
                    <p className="editorial-card-body body-sm">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="statement-band">
          <div className="stack-sm">
            <span className="eyebrow">
              <Layers size={14} aria-hidden="true" /> 03 {"//"} PRACTICAL &amp; SELF-DIRECTED STUDY
            </span>
            <h2 className="statement-quote">
              Project-based learning turns{" "}
              <span>theory into working code.</span>
            </h2>
            <p className="editorial-card-body">
              Every web concept becomes permanent when built directly into a live layout, tested in the browser, tracked in Git, and explained clearly for others.
            </p>
          </div>

          <div className="stack-sm">
            {learningMethodology.map((step) => (
              <div className="project-detail-block" key={step.number}>
                <span className="eyebrow">
                  {step.number} {"//"} {step.title}
                </span>
                <p className="body-sm text-secondary">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"04 // LEARNING RESOURCES & WORKFLOW"}
            title="Tools & References"
            highlight="Supporting Growth"
            description="How I organize study habits, practice code, and documentation."
            accent="violet"
          />

          <div className="grid-2">
            {studyResources.map((res) => (
              <article className="editorial-card" key={res.category}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <h3 className="editorial-card-title title-sm">
                      {res.category}
                    </h3>
                    <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                      <BookOpen size={17} />
                    </span>
                  </div>
                  <p className="editorial-card-body body-sm">
                    {res.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="split-12">
          <article className="identity-panel col-span-6">
            <div className="stack-md">
              <span className="eyebrow eyebrow-turquoise">
                05 {"//"} TECHNICAL SUBJECTS &amp; INTERESTS
              </span>
              <h2 className="editorial-card-title">
                Subjects &amp; Areas of Active Focus
              </h2>
              <div className="chip-group">
                {technicalSubjects.map((subject) => (
                  <span className="tag-pill tag-pill-cyan" key={subject}>
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="identity-panel col-span-6">
            <div className="stack-md">
              <div className="editorial-card-header">
                <div className="stack-xs">
                  <span className="eyebrow eyebrow-blue">
                    06 {"//"} FUTURE LEARNING PLANS
                  </span>
                  <h2 className="editorial-card-title">
                    Next Frontiers in Full-Stack Depth
                  </h2>
                </div>
                <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                  <Compass size={18} />
                </span>
              </div>

              <div className="stack-sm">
                {futureLearningPlans.map((plan) => (
                  <div className="project-detail-block" key={plan.title}>
                    <h3 className="editorial-card-title title-sm">
                      {plan.title}
                    </h3>
                    <p className="body-sm text-secondary">{plan.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <BookOpen size={14} aria-hidden="true" /> NEXT EXPLORATION
            </>
          }
          title="See how study turns into"
          highlight="real projects and goals."
          description="Explore my published web hubs, backend practice architectures, or long-term engineering roadmap."
        >
          <Link href="/projects" className="btn-primary">
            <Layers size={16} aria-hidden="true" />
            View Projects
          </Link>
          <Link href="/goals" className="btn-secondary">
            Explore Goals Roadmap
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
