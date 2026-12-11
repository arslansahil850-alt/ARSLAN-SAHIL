"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, ChevronDown, Globe } from "lucide-react";
import siteConfig from "@/config/site";
import Hero3DCanvas from "@/components/home/Hero3DCanvas";

function SocialOutlineIcon({ id }) {
  if (id === "github") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }

  return <Globe size={18} strokeWidth={1.75} aria-hidden="true" />;
}

export default function HeroSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);

  const enabledSocials = siteConfig.socialLinks.filter(
    (social) => social.enabled && Boolean(social.url)
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrameId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;

    const palette = [
      "168, 85, 247",
      "76, 215, 246",
      "232, 69, 255",
      "192, 132, 252",
    ];

    const particles = [];

    function initParticles() {
      particles.length = 0;
      const count = width < 720 ? 22 : 42;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.75 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.1 - Math.random() * 0.22,
          alpha: 0.16 + Math.random() * 0.44,
          pulseOffset: Math.random() * Math.PI * 2,
          color: palette[i % palette.length],
        });
      }
    }

    function resizeCanvas() {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        const flicker = 0.72 + 0.28 * Math.sin(time * 0.0012 + p.pulseOffset);
        const opacity = p.alpha * flicker;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${opacity.toFixed(3)})`;
        ctx.fill();

        if (!reducedMotionQuery.matches) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) {
            p.x = width + 8;
          } else if (p.x > width + 8) {
            p.x = -8;
          }
        }
      }
    }

    function tick(time) {
      if (!isVisible || document.hidden || reducedMotionQuery.matches) {
        animationFrameId = 0;
        return;
      }
      drawFrame(time);
      animationFrameId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (reducedMotionQuery.matches) {
        drawFrame(0);
        return;
      }
      if (!animationFrameId && isVisible && !document.hidden) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (reducedMotionQuery.matches) {
        drawFrame(0);
      }
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );

    function handleMotionChange() {
      stopLoop();
      startLoop();
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    }

    resizeCanvas();
    resizeObserver.observe(section);
    intersectionObserver.observe(section);
    reducedMotionQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-section"
      aria-label="Hero Introduction"
    >
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-aurora hero-aurora--primary" />
        <div className="hero-aurora hero-aurora--secondary" />
        <div className="hero-aurora hero-aurora--violet" />
        <div className="hero-light-beam" />
        <div className="hero-grid-texture" />
        <canvas ref={canvasRef} className="hero-particles-canvas" />
        <div className="hero-vignette" />
      </div>

      <div className="hero-stage">
        <div className="hero-grid">
          <div className="hero-intro">
            <p className="hero-eyebrow-line hero-reveal hero-reveal-1">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>WELCOME TO MY DIGITAL SPACE</span>
            </p>

            <h1 className="hero-title hero-reveal hero-reveal-2">
              ARSLAN <span>SAHIL</span>
            </h1>

            <p className="hero-role hero-reveal hero-reveal-3">
              Web Developer &amp; Technology Enthusiast
            </p>

            <p className="hero-description hero-reveal hero-reveal-4">
              Building digital experiences through technology, creativity and code.
            </p>

            <div className="hero-actions hero-reveal hero-reveal-5">
              <Link href="/projects" className="hero-btn-primary">
                <span>Explore Projects</span>
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </Link>

              <Link href="/contact" className="hero-btn-secondary">
                <Mail size={16} strokeWidth={1.9} aria-hidden="true" />
                <span>Contact Me</span>
              </Link>
            </div>

            {enabledSocials.length > 0 && (
              <div className="hero-social-block hero-reveal hero-reveal-6">
                <span className="hero-social-label">CONNECT WITH ME</span>
                <div className="hero-social-list" role="list">
                  {enabledSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-social-link"
                      aria-label={`${social.name} — opens in a new tab`}
                      title={social.name}
                      role="listitem"
                    >
                      <SocialOutlineIcon id={social.icon || social.id} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="hero-visual-column hero-reveal hero-reveal-visual">
            <Hero3DCanvas />
          </div>
        </div>
      </div>

      <a
        href="#introduction"
        className="hero-scroll-indicator hero-reveal hero-reveal-7"
        aria-label="Scroll down to personal introduction"
      >
        <span className="hero-scroll-label">SCROLL</span>
        <span className="hero-scroll-chevron" aria-hidden="true">
          <ChevronDown size={18} strokeWidth={1.8} />
        </span>
      </a>
    </section>
  );
}
