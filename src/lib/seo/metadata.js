import seoConfig from "@/config/seo";
import robotsConfig from "@/lib/seo/robots";

export function createMetadata({
  title,
  description,
  path = "",
} = {}) {
  const fullTitle = title
    ? `${title} | ${seoConfig.siteName}`
    : seoConfig.title;

  const pageDescription = description || seoConfig.description;

  const pageUrl = new URL(
    path.startsWith("/") ? path : `/${path}`,
    seoConfig.baseUrl
  ).toString();

  return {
    title: title || seoConfig.title,
    description: pageDescription,
    keywords: seoConfig.keywords,
    robots: robotsConfig,

    alternates: {
      canonical: pageUrl,
    },

    openGraph: {
      title: fullTitle,
      description: pageDescription,
      siteName: seoConfig.siteName,
      locale: seoConfig.locale,
      type: "website",
      url: pageUrl,
    },

    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: pageDescription,
    },
  };
}
