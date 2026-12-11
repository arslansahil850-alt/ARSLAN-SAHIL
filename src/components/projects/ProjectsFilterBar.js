"use client";

import { useState, useEffect, useRef, useId } from "react";
import { useProjectsFilter } from "@/components/projects/ProjectsFilterContext";
import useClickOutside from "@/hooks/useClickOutside";
import { Check, ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";

export default function ProjectsFilterBar() {
  const {
    projects,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    normalizedQuery,
    getCategoryCount,
    filteredProjects,
  } = useProjectsFilter();

  const [isCategoryMenuOpen, setIsCategoryMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  const categoryDropdownRef = useRef(null);
  const categoryTriggerRef = useRef(null);
  const mobileSearchWrapRef = useRef(null);
  const mobileSearchInputRef = useRef(null);
  const mobileSearchToggleRef = useRef(null);

  const categoryMenuId = useId();
  const mobileSearchId = useId();

  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) {
      return;
    }

    function updateHeaderHeight() {
      const height = Math.floor(header.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty(
          "--navbar-height",
          `${height}px`
        );
      }
    }

    updateHeaderHeight();

    if (typeof ResizeObserver === "undefined") {
      return;
    }

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 721px)");
    function handleViewportChange(event) {
      if (event.matches) {
        setIsCategoryMenuOpen(false);
        setIsMobileSearchOpen(false);
      }
    }

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleViewportChange);
      return () => mediaQuery.removeEventListener("change", handleViewportChange);
    }

    mediaQuery.addListener(handleViewportChange);
    return () => mediaQuery.removeListener(handleViewportChange);
  }, []);

  useClickOutside({
    enabled: isCategoryMenuOpen,
    refs: [categoryDropdownRef],
    onOutside: () => setIsCategoryMenuOpen(false),
    onEscape: () => {
      setIsCategoryMenuOpen(false);
      categoryTriggerRef.current?.focus();
    },
  });

  useClickOutside({
    enabled: isMobileSearchOpen,
    refs: [mobileSearchWrapRef, mobileSearchToggleRef],
    onOutside: () => setIsMobileSearchOpen(false),
    onEscape: () => {
      setIsMobileSearchOpen(false);
      mobileSearchToggleRef.current?.focus();
    },
  });

  const activeCategory =
    categories.find((cat) => cat.id === selectedCategory) || categories[0];
  const activeCategoryCount = activeCategory
    ? getCategoryCount(activeCategory.id)
    : projects.length;
  const hasActiveFilter = selectedCategory !== "all" || normalizedQuery.length > 0;

  function handleCategorySelect(categoryId) {
    setSelectedCategory(categoryId);
    setIsCategoryMenuOpen(false);
  }

  function handleToggleMobileSearch() {
    setIsCategoryMenuOpen(false);
    setIsMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        requestAnimationFrame(() => {
          mobileSearchInputRef.current?.focus();
        });
      }
      return next;
    });
  }

  return (
    <nav className="projects-filter-navbar" aria-label="Projects filter navigation">
      <div className="container projects-filter-navbar-inner">
        <div className="projects-filter-desktop-wrap">
          <div className="projects-filter-header">
            <span className="eyebrow">FILTER BY CATEGORY</span>
            <span className="mono-meta text-muted projects-filter-summary">
              Showing {filteredProjects.length} of {projects.length} projects
            </span>
          </div>

          <div
            className="filter-bar projects-category-desktop"
            role="group"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`filter-chip ${isActive ? "active" : ""}`}
                  aria-pressed={isActive}
                  onClick={() => handleCategorySelect(cat.id)}
                >
                  <span>{cat.label}</span>
                  <span className="filter-chip-count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="projects-search-row">
            <div className="projects-search-field">
              <Search
                size={17}
                className="projects-search-icon"
                aria-hidden="true"
              />
              <input
                type="search"
                className="projects-search-input"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search projects by name, description, or technology..."
                aria-label="Search projects by name, description, or technology"
              />
              {searchQuery.length > 0 && (
                <button
                  type="button"
                  className="projects-search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="projects-filter-mobile-wrap">
          <div className="projects-mobile-bar">
            <div className="projects-category-mobile" ref={categoryDropdownRef}>
              <button
                ref={categoryTriggerRef}
                type="button"
                className={`projects-category-trigger ${isCategoryMenuOpen ? "is-open" : ""}`}
                aria-expanded={isCategoryMenuOpen}
                aria-controls={categoryMenuId}
                aria-label={`Categories, selected ${activeCategory?.label || "All Projects"}`}
                onClick={() => {
                  setIsMobileSearchOpen(false);
                  setIsCategoryMenuOpen((prev) => !prev);
                }}
              >
                <span className="projects-category-trigger-label">
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  <span>Categories</span>
                </span>
                <span className="projects-category-trigger-meta">
                  {activeCategory && (
                    <span className="projects-category-active-pill">
                      {activeCategory.label} ({activeCategoryCount})
                    </span>
                  )}
                  <ChevronDown
                    size={15}
                    className={`projects-category-chevron ${isCategoryMenuOpen ? "is-open" : ""}`}
                    aria-hidden="true"
                  />
                </span>
              </button>

              {isCategoryMenuOpen && (
                <div
                  id={categoryMenuId}
                  className="projects-category-dropdown"
                  role="group"
                  aria-label="Filter projects by category"
                >
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat.id;
                    const count = getCategoryCount(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        className={`projects-category-option ${isActive ? "active" : ""}`}
                        aria-pressed={isActive}
                        onClick={() => handleCategorySelect(cat.id)}
                      >
                        <span className="projects-category-option-label">
                          <span>{cat.label}</span>
                          {isActive && <Check size={14} aria-hidden="true" />}
                        </span>
                        <span className="filter-chip-count">{count}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <button
              ref={mobileSearchToggleRef}
              type="button"
              className={`projects-mobile-search-toggle ${
                isMobileSearchOpen || normalizedQuery.length > 0 ? "active" : ""
              }`}
              aria-expanded={isMobileSearchOpen}
              aria-controls={mobileSearchId}
              aria-label={isMobileSearchOpen ? "Close project search" : "Open project search"}
              onClick={handleToggleMobileSearch}
            >
              {isMobileSearchOpen ? (
                <X size={16} aria-hidden="true" />
              ) : (
                <Search size={16} aria-hidden="true" />
              )}
              <span className="projects-mobile-search-toggle-text">Search</span>
            </button>
          </div>

          {isMobileSearchOpen && (
            <div
              id={mobileSearchId}
              className="projects-mobile-search-panel"
              ref={mobileSearchWrapRef}
            >
              <div className="projects-search-field">
                <Search
                  size={17}
                  className="projects-search-icon"
                  aria-hidden="true"
                />
                <input
                  ref={mobileSearchInputRef}
                  type="search"
                  className="projects-search-input"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search projects by name, description, or technology..."
                  aria-label="Search projects by name, description, or technology"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    className="projects-search-clear"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {(hasActiveFilter || isMobileSearchOpen) && (
            <div className="projects-mobile-status">
              <span className="mono-meta text-muted">
                Showing {filteredProjects.length} of {projects.length} projects
              </span>
              {normalizedQuery.length > 0 && !isMobileSearchOpen && (
                <button
                  type="button"
                  className="projects-mobile-clear-inline"
                  onClick={() => setSearchQuery("")}
                >
                  Clear &ldquo;{searchQuery.trim()}&rdquo;
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
