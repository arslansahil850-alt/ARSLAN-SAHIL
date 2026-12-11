import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  technicalInterests,
  sportInterests,
  supportingInterests,
} from "@/data/content/interests";
import { createMetadata } from "@/lib/seo/metadata";
import {
  Laptop,
  Smartphone,
  Palette,
  Globe,
  Compass,
  Trophy,
  Activity,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export const metadata = createMetadata({
  title: "Interests & Exploration",
  description:
    "Explore the technical domains, digital creativity, and outdoor sports that inspire ARSLAN SAHIL.",
  path: "/interests",
});

const techIcons = {
  "web-development": Globe,
  "computer-technology": Laptop,
  "mobile-technology": Smartphone,
  "digital-creativity": Palette,
  "technology-exploration": Compass,
};

const sportIcons = {
  badminton: Activity,
  cricket: Trophy,
};

export default function InterestsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="BEYOND CODE // CURIOSITY & BALANCE"
        title="Interests &"
        highlight="Exploration"
        description="The technology ecosystems, digital creativity principles, and active sports that keep me curious, disciplined, and balanced every day."
        pills={[
          "Web Development",
          "Computer & Mobile Technology",
          "Digital Creativity",
          "Badminton & Cricket",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">VISUAL PHILOSOPHY</span>
            <p className="body-sm text-secondary">
              Presented cleanly with typographic hierarchy, geometry, and icons—balancing technical exploration with active offline discipline.
            </p>
          </div>
        }
      />

      <section className="container page-body">
        <div className="stack-md">
          <SectionHeading
            eyebrow={"01 // TECHNICAL & CREATIVE DOMAINS"}
            title="Digital Craft &"
            highlight="Technology Exploration"
            description="Five interconnected areas of technology and creativity that drive my daily curiosity."
            accent="cyan"
          />

          <div className="grid-3">
            {technicalInterests.map((item, idx) => {
              const Icon = techIcons[item.id] || Compass;
              const isWide = idx === technicalInterests.length - 1;
              return (
                <article
                  className={`editorial-card ${isWide ? "grid-span-2" : ""}`}
                  key={item.id}
                >
                  <div className="stack-md">
                    <div className="editorial-card-header">
                      <span className="eyebrow">{item.tag}</span>
                      <span className="card-icon-box" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                    </div>
                    <h3 className="editorial-card-title">{item.title}</h3>
                    <p className="editorial-card-body">{item.description}</p>
                  </div>

                  <div className="chip-group">
                    {item.highlights.map((tag) => (
                      <span className="tag-pill tag-pill-cyan" key={tag}>
                        {tag}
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
            eyebrow={"02 // SPORTS & ACTIVE BALANCE"}
            title="Energy & Focus"
            highlight="Away From the Keyboard"
            description="Staying active through badminton and cricket builds endurance, sharp reflexes, patience, and team coordination."
            accent="blue"
          />

          <div className="grid-2">
            {sportInterests.map((sport) => {
              const Icon = sportIcons[sport.id] || Activity;
              return (
                <article
                  className="editorial-card editorial-card-lowest editorial-card-accent-cyan"
                  key={sport.id}
                >
                  <div className="stack-md">
                    <div className="editorial-card-header">
                      <div className="inline-meta">
                        <span className="card-icon-box card-icon-box-lg" aria-hidden="true">
                          <Icon size={24} />
                        </span>
                        <div className="stack-xs">
                          <span className="eyebrow">{sport.tag}</span>
                          <h3 className="editorial-card-title">{sport.title}</h3>
                        </div>
                      </div>
                    </div>

                    <p className="editorial-card-body">{sport.description}</p>

                    <div className="project-detail-block">
                      <span className="identity-meta-label">Mindset Connection</span>
                      <p className="body-sm text-secondary">{sport.mindsetLink}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"03 // SUPPORTING HABITS"}
            title="Communication &"
            highlight="Daily Rhythm"
            accent="violet"
          />

          <div className="grid-2">
            {supportingInterests.map((item) => (
              <article className="editorial-card" key={item.title}>
                <div className="stack-sm">
                  <div className="editorial-card-header">
                    <h3 className="editorial-card-title title-sm">{item.title}</h3>
                    <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                      <Sparkles size={17} />
                    </span>
                  </div>
                  <p className="editorial-card-body body-sm">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <Sparkles size={14} aria-hidden="true" /> PERSONAL GROWTH
            </>
          }
          title="Curiosity in tech,"
          highlight="discipline in routine."
          description="Learn more about my background, explore published projects, or connect directly."
        >
          <Link href="/about" className="btn-primary">
            More About Me <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Projects
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
