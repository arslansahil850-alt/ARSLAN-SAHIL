
import seoConfig from "@/config/seo";

const routes = [
  "",
  "about",
  "story",
  "skills",
  "projects",
  "education",
  "achievements",
  "goals",
  "interests",
  "contact",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: route
      ? `${seoConfig.baseUrl}/${route}`
      : seoConfig.baseUrl,

    lastModified: new Date(),

    changeFrequency: "monthly",

    priority: route === "" ? 1 : 0.7,
  }));
}
