import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import AchievementsExplorer from "@/components/achievements/AchievementsExplorer";
import milestones, {
  achievementCategories,
  certificates,
  certificateSlotConfig,
} from "@/data/content/achievements";
import projects from "@/data/projects";
import { createMetadata } from "@/lib/seo/metadata";
import { stripProtocol } from "@/lib/format";
import { Award, Target, Globe, ArrowUpRight } from "lucide-react";

export const metadata = createMetadata({
  title: "Achievements & Milestones",
  description:
    "Confirmed personal, development, published project, and future milestones of ARSLAN SAHIL—plus a scalable archive for verified certificates.",
  path: "/achievements",
});

export default function AchievementsPage() {
  const publishedProjects = projects.filter((p) => Boolean(p.liveUrl));
  const completedCount = milestones.filter((m) => m.status === "Completed").length;

  return (
    <main>
      <PageHeader
        eyebrow="PROGRESS & MILESTONES // VERIFIED RECORD"
        title="Achievements &"
        highlight="Key Milestones"
        description="A transparent, expandable record of confirmed personal milestones, technical progress, completed web deployments, and future goals—strictly without fabricated awards or unverified credentials."
        pills={[
          "Personal Milestones",
          "Development Progress",
          "Published Websites",
          "Certificates Ready",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">ARCHIVE SUMMARY</span>
            <div className="identity-meta-list no-divider">
              <div className="identity-meta-item">
                <span className="identity-meta-label">Completed</span>
                <span className="identity-meta-value text-accent">
                  {String(completedCount).padStart(2, "0")} Milestones
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Live Sites</span>
                <span className="identity-meta-value">
                  {String(publishedProjects.length).padStart(2, "0")} Published
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Tracked Total</span>
                <span className="identity-meta-value">
                  {String(milestones.length).padStart(2, "0")} Entries
                </span>
              </div>
              <div className="identity-meta-item">
                <span className="identity-meta-label">Certificates</span>
                <span className="identity-meta-value">
                  {certificates.length > 0
                    ? `${certificates.length} Verified`
                    : "Archive Ready"}
                </span>
              </div>
            </div>
          </div>
        }
      />

      <section className="container page-body">
        <div className="statement-band">
          <div className="stack-sm">
            <span className="eyebrow">
              <Award size={14} aria-hidden="true" /> 01 {"//"} HONEST MILESTONE STANDARD
            </span>
            <h2 className="statement-quote">
              Authentic progress over{" "}
              <span>exaggerated claims.</span>
            </h2>
            <p className="editorial-card-body">
              Every milestone listed below reflects real, verifiable progress—establishing AS DEVELOPERS, shipping live websites to Netlify and Vercel, building practical full-stack skills, and clearly separating upcoming milestones from completed work.
            </p>
          </div>

          <div className="stack-sm">
            <span className="identity-meta-label">Published Web Deployments</span>
            {publishedProjects.map((proj) => (
              <a
                key={proj.id}
                href={proj.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <span className="card-icon-box card-icon-box-turquoise" aria-hidden="true">
                  <Globe size={17} />
                </span>
                <div className="stack-xs">
                  <span className="editorial-card-title title-sm">{proj.name}</span>
                  <span className="mono-meta text-accent">
                    {stripProtocol(proj.liveUrl)} · {proj.platform}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="stack-md">
          <SectionHeading
            eyebrow={"02 // SCALABLE MILESTONE & CREDENTIAL ARCHIVE"}
            title="Milestones Across"
            highlight="Every Stage"
            description="Filter across personal, development, published work, technical, learning, and future milestone tracks."
            accent="blue"
          />

          <AchievementsExplorer
            categories={achievementCategories}
            milestones={milestones}
            certificates={certificates}
            certificateSlotConfig={certificateSlotConfig}
          />
        </div>

        <CtaBanner
          eyebrow={
            <>
              <Target size={14} aria-hidden="true" /> LOOKING FORWARD
            </>
          }
          title="Working toward"
          highlight="future milestones."
          description="My primary ambition is to become an earning full-stack web developer while expanding live projects and educational guides under AS DEVELOPERS."
        >
          <Link href="/goals" className="btn-primary">
            Explore My Goals <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn-secondary">
            View Projects
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
