import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import ContactForm from "@/components/ContactForm";
import CtaBanner from "@/components/ui/CtaBanner";
import SectionHeading from "@/components/ui/SectionHeading";
import siteConfig from "@/config/site";
import { createMetadata } from "@/lib/seo/metadata";
import { getGmailComposeUrl, stripGithubOrigin } from "@/lib/format";
import {
  ArrowUpRight,
  Mail,
  MessageSquare,
  Code2,
  MapPin,
  Briefcase,
  BookOpen,
  Layers,
  Globe,
} from "lucide-react";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Connect with ARSLAN SAHIL via direct email, WhatsApp, GitHub, or the contact form.",
  path: "/contact",
});

const collaborationTopics = [
  {
    icon: Briefcase,
    eyebrow: "PROFESSIONAL COLLABORATION",
    title: "Web Projects & Engineering Work",
    description:
      "Discuss frontend interfaces, responsive websites, or collaborative full-stack project ideas under AS DEVELOPERS.",
  },
  {
    icon: Layers,
    eyebrow: "PROJECT DISCUSSIONS",
    title: "Live Sites & Architecture Feedback",
    description:
      "Share thoughts on ARSLAN WEBLAB, MY PROJECTS HUB, PROJECTS HUB, or upcoming builds and features.",
  },
  {
    icon: BookOpen,
    eyebrow: "LEARNING COLLABORATIONS",
    title: "Study & Educational Resources",
    description:
      "Connect regarding programming cheat sheets, web development exercises, diagrams, and peer learning in English or Urdu.",
  },
  {
    icon: MessageSquare,
    eyebrow: "GENERAL INQUIRIES",
    title: "Feedback & Direct Conversations",
    description:
      "Reach out with questions, constructive feedback, or general introductions anytime.",
  },
];

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        eyebrow="LET'S CONNECT // COLLABORATE WITH AS DEVELOPERS"
        title="Let's Build &"
        highlight="Collaborate"
        description="Have a web project idea, collaboration topic, feedback on my portfolio, or a question about programming resources? Reach out directly via email or WhatsApp, or send a message below in English or Urdu."
        pills={[
          siteConfig.contact.location,
          siteConfig.profile.languages.join(" & "),
          "Direct Email & WhatsApp",
        ]}
        aside={
          <div className="stack-sm">
            <span className="eyebrow">DIRECT CHANNELS</span>
            <p className="body-sm text-secondary">
              Available for web project discussions, learning collaborations, and general inquiries from {siteConfig.contact.location}.
            </p>
            <a
              href={getGmailComposeUrl(siteConfig.contact.email)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-action-link"
            >
              Compose in Gmail <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        }
      />

      <section className="container page-body">
        <div className="stack-md">
          <SectionHeading
            eyebrow={"01 // COLLABORATION & INQUIRY TOPICS"}
            title="How We Can"
            highlight="Work & Connect"
            description="Whether you are looking to discuss an upcoming build, collaborate on study materials, or share feedback, here is what I welcome."
          />

          <div className="bento-4">
            {collaborationTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <article className="editorial-card" key={topic.title}>
                  <div className="stack-sm">
                    <div className="editorial-card-header">
                      <span className="eyebrow">{topic.eyebrow}</span>
                      <span className="card-icon-box" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                    </div>
                    <h2 className="editorial-card-title title-sm">
                      {topic.title}
                    </h2>
                    <p className="editorial-card-body body-sm">
                      {topic.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="contact-layout">
          <div className="stack-lg">
            <aside className="contact-information">
              <span className="eyebrow">02 {"//"} DIRECT CONTACT</span>
              <h2 className="mt-xs">Reach Out Directly</h2>

              <div className="stack-sm">
                <a
                  href={getGmailComposeUrl(siteConfig.contact.email)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                >
                  <span className="card-icon-box" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div className="stack-xs">
                    <span className="contact-item-label">Direct Email</span>
                    <span className="identity-meta-value">
                      {siteConfig.contact.email}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                >
                  <span className="card-icon-box card-icon-box-turquoise" aria-hidden="true">
                    <MessageSquare size={18} />
                  </span>
                  <div className="stack-xs">
                    <span className="contact-item-label">WhatsApp</span>
                    <span className="identity-meta-value">
                      {siteConfig.contact.phone}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                >
                  <span className="card-icon-box card-icon-box-blue" aria-hidden="true">
                    <Code2 size={18} />
                  </span>
                  <div className="stack-xs">
                    <span className="contact-item-label">GitHub</span>
                    <span className="identity-meta-value inline-meta">
                      {stripGithubOrigin(siteConfig.profile.github)}{" "}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </a>

                <div className="contact-channel-card">
                  <span className="card-icon-box card-icon-box-violet" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div className="stack-xs">
                    <span className="contact-item-label">Location</span>
                    <span className="identity-meta-value">
                      {siteConfig.contact.location}
                    </span>
                  </div>
                </div>

                <div className="contact-channel-card">
                  <span className="card-icon-box" aria-hidden="true">
                    <Globe size={18} />
                  </span>
                  <div className="stack-xs">
                    <span className="contact-item-label">Languages</span>
                    <span className="identity-meta-value">
                      {siteConfig.profile.languages.join(" & ")}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          <section className="contact-form-section">
            <span className="eyebrow">03 {"//"} SEND YOUR MESSAGE</span>
            <h2 className="mt-xs">Send a Message</h2>
            <p className="editorial-card-body mb-md">
              Fill out the fields below to send a message directly to {siteConfig.contact.email}.
            </p>
            <ContactForm />
          </section>
        </div>

        <CtaBanner
          eyebrow={
            <>
              <Mail size={14} aria-hidden="true" /> THANK YOU FOR VISITING
            </>
          }
          title="Always open to meaningful"
          highlight="conversations and ideas."
          description="Thank you for taking the time to explore the ARSLAN SAHIL portfolio. Feel free to message anytime via email, WhatsApp, or GitHub."
        >
          <a
            href={siteConfig.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Message on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <Link href="/projects" className="btn-secondary">
            Explore Projects
          </Link>
        </CtaBanner>
      </section>
    </main>
  );
}
