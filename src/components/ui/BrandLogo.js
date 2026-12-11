import Image from "next/image";
import siteConfig from "@/config/site";

const VARIANT_CLASS_MAP = {
  navbar: "brand-logo--navbar",
  footer: "brand-logo--footer",
  system: "brand-logo--system",
  showcase: "brand-logo--showcase",
};

/**
 * Renders the brand logo image and, when requested, the accompanying brand name.
 */
export default function BrandLogo({
  variant = "navbar",
  priority = false,
  withName = false,
  className = "",
}) {
  const variantClass = VARIANT_CLASS_MAP[variant] || VARIANT_CLASS_MAP.navbar;
  const combinedClassName = ["brand-logo", variantClass, className]
    .filter(Boolean)
    .join(" ");

  const [firstWord, ...restWords] = siteConfig.profile.brand.split(" ");
  const trailingName = restWords.join(" ");

  return (
    <>
      <Image
        src="/images/logo.webp"
        alt={withName ? "" : `${siteConfig.profile.brand} Logo`}
        aria-hidden={withName ? true : undefined}
        width={308}
        height={284}
        unoptimized
        priority={priority}
        className={combinedClassName}
      />
      {withName && (
        <span className="brand-wordmark">
          {firstWord}
          {trailingName ? (
            <>
              {" "}
              <span>{trailingName}</span>
            </>
          ) : null}
        </span>
      )}
    </>
  );
}
