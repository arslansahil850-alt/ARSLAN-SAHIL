"use client";

function scrollTargetToTop(target, behavior) {
  if (!target) {
    return;
  }

  if (typeof target.scrollTo === "function") {
    try {
      target.scrollTo({ top: 0, behavior });
      return;
    } catch {
      target.scrollTo(0, 0);
      return;
    }
  }

  if ("scrollTop" in target) {
    target.scrollTop = 0;
  }
}

export default function BackToTopButton() {
  function handleClick() {
    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    const shell = document.querySelector(".site-shell");
    if (shell && shell.scrollTop > 0) {
      scrollTargetToTop(shell, behavior);
    }

    const scrollRoot = document.scrollingElement || document.documentElement;
    if (scrollRoot && scrollRoot.scrollTop > 0) {
      scrollTargetToTop(scrollRoot, behavior);
    }

    if (document.body && document.body.scrollTop > 0) {
      scrollTargetToTop(document.body, behavior);
    }

    if (typeof window.scrollTo === "function") {
      try {
        window.scrollTo({ top: 0, behavior });
      } catch {
        window.scrollTo(0, 0);
      }
    }
  }

  return (
    <button type="button" onClick={handleClick}>
      Back to Home <span aria-hidden="true">↑</span>
    </button>
  );
}
