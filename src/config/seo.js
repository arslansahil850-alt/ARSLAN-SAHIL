
function normalizeBaseUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") {
    return null;
  }

  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) {
    return null;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    return new URL(withProtocol).toString().replace(/\/+$/, "");
  } catch {
    return null;
  }
}

function resolveBaseUrl() {
  return (
    normalizeBaseUrl(process.env.NEXT_PUBLIC_SITE_URL) ||
    normalizeBaseUrl(process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
    "http://localhost:3000"
  );
}

const seoConfig = {
  title: "ARSLAN SAHIL | Personal Portfolio",

  description:
    "Welcome to the personal portfolio of ARSLAN SAHIL. Explore projects, skills, personal journey, interests, and goals.",

  siteName: "ARSLAN SAHIL",

  baseUrl: resolveBaseUrl(),

  language: "en",
  locale: "en_US",

  themeColor: "#080810",

  keywords: [
    "Arslan Sahil",
    "Personal Portfolio",
    "Web Development",
    "Frontend Development",
    "Full Stack Developer",
    "AS Developers",
  ],
};

export default seoConfig;
