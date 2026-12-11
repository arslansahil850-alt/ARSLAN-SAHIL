import siteConfig from "@/config/site";
import { getGmailComposeUrl } from "@/lib/format";
import BrandLogo from "@/components/ui/BrandLogo";
import BackToTopButton from "@/components/ui/BackToTopButton";
import Link from "next/link";

const ARSLAN_WEBLAB_URL = "https://arslan-weblab.netlify.app/";
const footerLinks = siteConfig.navigation;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" className="navbar-brand">
              <BrandLogo variant="footer" withName />
            </Link>

            <p>
              {siteConfig.profile.brand} · Exploring technology, building ideas,
              and crafting modern web experiences from{" "}
              {siteConfig.contact.location}.
            </p>
          </div>

          <div className="footer-navigation">
            <h3 className="footer-col-title">Navigation</h3>
            <div className="footer-links">
              {footerLinks.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-social">
            <h3 className="footer-col-title">Online</h3>
            {siteConfig.socialLinks
              .filter((social) => social.enabled)
              .map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            <a
              href={ARSLAN_WEBLAB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              ARSLAN WEBLAB <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="footer-contact">
            <h3 className="footer-col-title">Contact</h3>
            <a
              href={getGmailComposeUrl(siteConfig.contact.email)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.contact.email}
            </a>
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ({siteConfig.contact.phone})
            </a>
            <p>{siteConfig.contact.location}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ·{" "}
            {siteConfig.profile.brand}
          </p>

          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
