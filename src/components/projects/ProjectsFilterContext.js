"use client";

import { createContext, useContext, useMemo, useState } from "react";

const ProjectsFilterContext = createContext(null);

function matchesCategory(project, categoryId) {
  if (categoryId === "all") {
    return true;
  }
  return Array.isArray(project.categories) && project.categories.includes(categoryId);
}

function matchesSearchQuery(project, normalizedQuery, categoryLabelMap) {
  if (!normalizedQuery) {
    return true;
  }

  const categoryTerms = (project.categories || []).flatMap((catId) => {
    const label = categoryLabelMap.get(catId);
    return label ? [catId, label] : [catId];
  });

  const searchableValues = [
    project.name,
    project.description,
    ...(project.technologies || []),
    ...categoryTerms,
  ];

  return searchableValues.some(
    (value) =>
      typeof value === "string" &&
      value.toLowerCase().includes(normalizedQuery)
  );
}

export function ProjectsFilterProvider({ projects, categories, children }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryLabelMap = useMemo(
    () => new Map(categories.map((cat) => [cat.id, cat.label])),
    [categories]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isDefaultView = selectedCategory === "all" && !normalizedQuery;

  const getCategoryCount = (categoryId) =>
    projects.filter((project) => matchesCategory(project, categoryId)).length;

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          matchesCategory(project, selectedCategory) &&
          matchesSearchQuery(project, normalizedQuery, categoryLabelMap)
      ),
    [projects, selectedCategory, normalizedQuery, categoryLabelMap]
  );

  const frontendProjects = useMemo(
    () => filteredProjects.filter((project) => project.section !== "interactive"),
    [filteredProjects]
  );

  const interactiveProjects = useMemo(
    () => filteredProjects.filter((project) => project.section === "interactive"),
    [filteredProjects]
  );

  const value = {
    projects,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    normalizedQuery,
    isDefaultView,
    categoryLabelMap,
    getCategoryCount,
    filteredProjects,
    frontendProjects,
    interactiveProjects,
  };

  return (
    <ProjectsFilterContext.Provider value={value}>
      {children}
    </ProjectsFilterContext.Provider>
  );
}

export function useProjectsFilter() {
  const context = useContext(ProjectsFilterContext);
  if (!context) {
    throw new Error("useProjectsFilter must be used within ProjectsFilterProvider");
  }
  return context;
}
