"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  User,
  BookOpen,
  Code2,
  FolderKanban,
  LayoutGrid,
  GraduationCap,
  Award,
  Target,
  Compass,
  Mail,
} from "lucide-react";

import siteConfig from "@/config/site";
import BrandLogo from "@/components/ui/BrandLogo";
import useClickOutside from "@/hooks/useClickOutside";

const MAIN_HREFS = ["/", "/about", "/story", "/skills", "/projects"];
const EXTRA_HREFS = ["/education", "/achievements", "/goals", "/interests"];

const NAV_ICONS = {
  "/": Home,
  "/about": User,
  "/story": BookOpen,
  "/skills": Code2,
  "/projects": FolderKanban,
  "/education": GraduationCap,
  "/achievements": Award,
  "/goals": Target,
  "/interests": Compass,
  "/contact": Mail,
};

const EXTRA_DESCRIPTIONS = {
  "/education": "Academic path & self-study",
  "/achievements": "Milestones & archive",
  "/goals": "Roadmap & career vision",
  "/interests": "Tech domains & balance",
};

const mainNavLinks = MAIN_HREFS.map((href) =>
  siteConfig.navigation.find((item) => item.href === href)
).filter(Boolean);

const extraNavLinks = EXTRA_HREFS.map((href) =>
  siteConfig.navigation.find((item) => item.href === href)
).filter(Boolean);

const contactNavLink = siteConfig.navigation.find((item) => item.href === "/contact") || {
  label: "Contact",
  href: "/contact",
};

export default function Navbar() {
  const [openMenuForPath, setOpenMenuForPath] = useState(null);
  const [openExtraForPath, setOpenExtraForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const isHeroRoute = pathname === "/";
  const menuOpen = openMenuForPath === pathname;
  const extraOpen = openExtraForPath === pathname;

  const navLinksRef = useRef(null);
  const brandLinkRef = useRef(null);
  const backdropRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const extraButtonRef = useRef(null);
  const extraPanelRef = useRef(null);
  const openedByToggleRef = useRef(false);
  const skipScrollRestoreRef = useRef(false);

  const isPathActive = useCallback(
    (href) => pathname === href || (href !== "/" && pathname?.startsWith(`${href}/`)),
    [pathname]
  );

  const isExtraRouteActive = extraNavLinks.some((link) => isPathActive(link.href));

  const closeMenu = useCallback(({ restoreFocus = false, skipScrollRestore = false } = {}) => {
    skipScrollRestoreRef.current = skipScrollRestore;
    setOpenMenuForPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        toggleButtonRef.current?.focus({ preventScroll: true });
      });
    }
  }, []);

  const closeExtra = useCallback(({ restoreFocus = false } = {}) => {
    setOpenExtraForPath(null);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        extraButtonRef.current?.focus({ preventScroll: true });
      });
    }
  }, []);

  function toggleMenu(event) {
    if (menuOpen) {
      closeMenu();
      return;
    }
    setOpenExtraForPath(null);
    skipScrollRestoreRef.current = false;
    openedByToggleRef.current = event?.detail === 0;
    setOpenMenuForPath(pathname);
  }

  function toggleExtra() {
    if (extraOpen) {
      closeExtra();
      return;
    }
    setOpenMenuForPath(null);
    setOpenExtraForPath(pathname);
  }

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 28);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1025px)");

    function handleViewportChange(event) {
      if (event.matches) {
        setOpenMenuForPath(null);
      }
    }

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleViewportChange);
      return () => {
        mediaQuery.removeEventListener("change", handleViewportChange);
      };
    }

    mediaQuery.addListener(handleViewportChange);
    return () => {
      mediaQuery.removeListener(handleViewportChange);
    };
  }, []);

  useClickOutside({
    enabled: extraOpen,
    refs: [extraPanelRef, extraButtonRef],
    onOutside: () => closeExtra(),
    onEscape: () => closeExtra({ restoreFocus: true }),
  });

  useClickOutside({
    enabled: menuOpen,
    refs: [navLinksRef, toggleButtonRef],
    ignoreRefs: [backdropRef, brandLinkRef],
    onOutside: () => closeMenu(),
    onEscape: () => closeMenu({ restoreFocus: true }),
  });

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const previousHtmlScrollBehavior = html.style.scrollBehavior;
    const previousBodyPosition = body.style.position;
    const previousBodyTop = body.style.top;
    const previousBodyLeft = body.style.left;
    const previousBodyRight = body.style.right;
    const previousBodyWidth = body.style.width;
    const previousBodyPaddingRight = body.style.paddingRight;

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    if (openedByToggleRef.current) {
      openedByToggleRef.current = false;
      const firstLink = navLinksRef.current?.querySelector("a[href]");
      if (firstLink) {
        requestAnimationFrame(() => {
          firstLink.focus({ preventScroll: true });
        });
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Tab" && window.innerWidth <= 1024) {
        const links = navLinksRef.current
          ? Array.from(navLinksRef.current.querySelectorAll("a[href]"))
          : [];
        const focusables = [...links, toggleButtonRef.current].filter(Boolean);
        if (focusables.length === 0) {
          return;
        }

        const firstFocusable = focusables[0];
        const lastFocusable = focusables[focusables.length - 1];

        if (!event.shiftKey && document.activeElement === lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        } else if (event.shiftKey && document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      body.style.position = previousBodyPosition;
      body.style.top = previousBodyTop;
      body.style.left = previousBodyLeft;
      body.style.right = previousBodyRight;
      body.style.width = previousBodyWidth;
      body.style.paddingRight = previousBodyPaddingRight;

      const shouldSkipRestore = skipScrollRestoreRef.current;
      skipScrollRestoreRef.current = false;
      if (!shouldSkipRestore && scrollY > 0) {
        html.style.scrollBehavior = "auto";
        window.scrollTo(0, scrollY);
        html.style.scrollBehavior = previousHtmlScrollBehavior;
      }

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const headerClassName = [
    "site-header",
    isHeroRoute ? "site-header--hero" : "site-header--subpage",
    scrolled ? "site-header--scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {menuOpen && (
        <div
          ref={backdropRef}
          className="mobile-menu-backdrop"
          aria-hidden="true"
          onClick={() => closeMenu()}
        />
      )}
      <header className={headerClassName}>
        <nav className="navbar container" aria-label="Main navigation">
          <Link
            ref={brandLinkRef}
            href="/"
            className="navbar-brand"
            onClick={() => {
              closeExtra();
              closeMenu({ skipScrollRestore: pathname !== "/" });
            }}
          >
            <BrandLogo variant="navbar" priority withName />
          </Link>

          <div
            ref={navLinksRef}
            className={`navbar-links ${menuOpen ? "open" : ""}`}
            id="main-navigation"
          >
            {mainNavLinks.map((link) => {
              const Icon = NAV_ICONS[link.href] || Home;
              const isActive = isPathActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link-item ${isActive ? "active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => closeMenu({ skipScrollRestore: pathname !== link.href })}
                >
                  <Icon size={15} strokeWidth={1.85} className="nav-link-icon" aria-hidden="true" />
                  <span>{link.label}</span>
                </Link>
              );
            })}

            <Link
              href={contactNavLink.href}
              className={`nav-link-item nav-mobile-contact ${
                isPathActive(contactNavLink.href) ? "active" : ""
              }`}
              aria-current={isPathActive(contactNavLink.href) ? "page" : undefined}
              onClick={() => closeMenu({ skipScrollRestore: pathname !== contactNavLink.href })}
            >
              <Mail size={15} strokeWidth={1.85} className="nav-link-icon" aria-hidden="true" />
              <span>{contactNavLink.label}</span>
            </Link>
          </div>

          <div className="navbar-actions">
            <div className="navbar-extra-wrap">
              <button
                ref={extraButtonRef}
                type="button"
                className={`navbar-grid-btn ${extraOpen ? "open" : ""} ${
                  isExtraRouteActive ? "active" : ""
                }`}
                onClick={toggleExtra}
                aria-label="Open additional portfolio pages"
                aria-expanded={extraOpen}
                aria-controls="extra-pages-panel"
                title="More pages"
              >
                <LayoutGrid size={17} strokeWidth={1.85} aria-hidden="true" />
              </button>

              {extraOpen && (
                <div
                  ref={extraPanelRef}
                  id="extra-pages-panel"
                  className="extra-pages-panel"
                  role="region"
                  aria-label="Additional portfolio sections"
                >
                  <div className="extra-pages-header">
                    <span className="extra-pages-title">Explore More</span>
                    <span className="extra-pages-subtitle">Portfolio Sections</span>
                  </div>
                  <div className="extra-pages-grid">
                    {extraNavLinks.map((link) => {
                      const Icon = NAV_ICONS[link.href] || Compass;
                      const isActive = isPathActive(link.href);

                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          className={`extra-page-link ${isActive ? "active" : ""}`}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => closeExtra()}
                        >
                          <span className="extra-page-icon" aria-hidden="true">
                            <Icon size={16} strokeWidth={1.85} />
                          </span>
                          <span className="extra-page-copy">
                            <span className="extra-page-label">{link.label}</span>
                            <span className="extra-page-desc">
                              {EXTRA_DESCRIPTIONS[link.href]}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href={contactNavLink.href}
              className={`navbar-cta ${isPathActive(contactNavLink.href) ? "active" : ""}`}
              aria-current={isPathActive(contactNavLink.href) ? "page" : undefined}
              onClick={() => closeExtra()}
            >
              <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
              <span>{contactNavLink.label}</span>
            </Link>

            <button
              ref={toggleButtonRef}
              className="mobile-menu-toggle"
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
            >
              {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
