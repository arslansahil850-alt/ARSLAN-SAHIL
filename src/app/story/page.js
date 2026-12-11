import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import StoryTimeline from "@/components/story/StoryTimeline";
import storyChapters, { storyPhases, storyLessons } from "@/data/content/story";
import siteConfig from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";
import { Compass, Cpu, TrendingUp, Mail, ArrowUpRight } from "lucide-react";

export const metadata = createMetadata({
  title: "My Story",
  description:
    "Explore the 12-chapter personal development journey and long-term vision of ARSLAN SAHIL.",
  path: "/story",
});

export default function StoryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="MY STORY // PERSONAL JOURNEY"
        title="Every craft begins with"
        highlight="curiosity and consistency."
        description={`I am ${siteConfig.profile.name} from ${siteConfig.contact.location}. My journey connects a deep interest in computers and mobile technology with frontend architecture, server-side JavaScript, practical web builds, and long-term full-stack ambitions.`}
        pills={[
          "12 Chapters",
          siteConfig.profile.brand,
          siteConfig.contact.location,
          "Configurable Milestones",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">TIMELINE NOTE</span>
            <p className="body-sm text-secondary">
              All chapters reflect verified experiences and current direction without fabricated dates. Unknown dates remain cleanly configurable inside centralized data.
            </p>
            <Link href="/achievements" className="inline-action-link">
              View Confirmed Milestones <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        }
      />

      <section className="container page-body">
        <div className="statement-band">
          <div className="stack-sm">
            <span className="eyebrow">
              <Compass size={14} aria-hidden="true" /> 01 {"//"} STORY OVERVIEW
            </span>
            <h2 className="statement-quote">
              From observing digital tools to{" "}
              <span>engineering live web hubs.</span>
            </h2>
            <p className="editorial-card-body">
              Along with my academic journey at {siteConfig.profile.institution}, building websites and practicing full-stack fundamentals under {siteConfig.profile.brand} has shaped how I think about structure, design, debugging, and lifelong technical growth.
            </p>
          </div>

          <div className="identity-meta-list no-divider">
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Origins</span>
              <span className="identity-meta-value">Tech &amp; Device Curiosity</span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Core Craft</span>
              <span className="identity-meta-value">Frontend &amp; Backend Web</span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Current Focus</span>
              <span className="identity-meta-value">Practical Full-Stack</span>
            </div>
            <div className="identity-meta-tile">
              <span className="identity-meta-label">Vision</span>
              <span className="identity-meta-value">Earning Developer</span>
            </div>
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"02 // INTERACTIVE 12-CHAPTER TIMELINE"}
            title="Chapters of My"
            highlight="Development Journey"
            description="Filter by phase to trace how curiosity evolved into semantic HTML5/CSS3 foundations, React.js interfaces, Node.js and Express.js backend exploration, practical deployments, and long-term ambitions."
            accent="cyan"
          />

          <StoryTimeline phases={storyPhases} chapters={storyChapters} />
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"03 // REFLECTIONS & DIRECTION"}
            title="Key Lessons &"
            highlight="Long-Term Outlook"
            accent="violet"
          />

          <div className="grid-3">
            {storyLessons.map((lesson) => (
              <article className="editorial-card" key={lesson.title}>
                <div className="stack-sm">
                  <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                    <Cpu size={18} />
                  </span>
                  <h3 className="editorial-card-title title-sm">{lesson.title}</h3>
                  <p className="editorial-card-body body-sm">
                    {lesson.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <article className="editorial-card editorial-card-accent-cyan">
            <div className="stack-sm">
              <div className="editorial-card-header">
                <span className="eyebrow">CURRENT DIRECTION</span>
                <span className="card-icon-box" aria-hidden="true">
                  <Compass size={18} />
                </span>
              </div>
              <h2 className="editorial-card-title">
                Strengthening Practical Full-Stack Architecture
              </h2>
              <p className="editorial-card-body">
                Every day is focused on writing cleaner React.js interfaces, sharpening Node.js and Express.js backend routing, organizing code cleanly in Git and GitHub, and preparing educational resources for learners.
              </p>
            </div>
          </article>

          <article className="editorial-card editorial-card-accent-blue">
            <div className="stack-sm">
              <div className="editorial-card-header">
                <span className="eyebrow eyebrow-blue">LONG-TERM VISION</span>
                <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                  <TrendingUp size={18} />
                </span>
              </div>
              <h2 className="editorial-card-title">
                Becoming an Earning Full-Stack Web Developer
              </h2>
              <p className="editorial-card-body">
                Working purposefully under {siteConfig.profile.brand} to deliver dependable full-stack web solutions, grow professionally in English and Urdu, and maintain curiosity across evolving web technologies.
              </p>
            </div>
          </article>
        </div>

        <CtaBanner
          eyebrow="THE JOURNEY CONTINUES"
          title="Building steadily,"
          highlight="one release at a time."
          description="Inspect the projects I have launched online, view confirmed milestones, or get in touch directly."
        >
          <Link href="/projects" className="btn-primary">
            View Projects <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            <Mail size={16} aria-hidden="true" />
            Get In Touch
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
