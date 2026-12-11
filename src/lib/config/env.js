import siteConfig from "@/config/site";

const DEFAULT_FROM_EMAIL = "ARSLAN SAHIL Portfolio <onboarding@resend.dev>";
const DEFAULT_RATE_LIMIT_MAX = 5;
const DEFAULT_RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const DEFAULT_DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

function parsePositiveInt(value, fallback) {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseOrigins(value) {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

export function getContactEnv() {
  return {
    resendApiKey: (process.env.RESEND_API_KEY || "").trim(),
    contactToEmail: (process.env.CONTACT_TO_EMAIL || siteConfig.contact.email).trim(),
    contactFromEmail: (process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL).trim(),
    sendConfirmation: process.env.CONTACT_SEND_CONFIRMATION !== "false",
    rateLimitMaxRequests: parsePositiveInt(
      process.env.CONTACT_RATE_LIMIT_MAX,
      DEFAULT_RATE_LIMIT_MAX
    ),
    rateLimitWindowMs: parsePositiveInt(
      process.env.CONTACT_RATE_LIMIT_WINDOW_MS,
      DEFAULT_RATE_LIMIT_WINDOW_MS
    ),
    duplicateWindowMs: parsePositiveInt(
      process.env.CONTACT_DUPLICATE_WINDOW_MS,
      DEFAULT_DUPLICATE_WINDOW_MS
    ),
    allowedOrigins: parseOrigins(process.env.ALLOWED_ORIGINS),
  };
}

export function validateEmailEnv(env = getContactEnv()) {
  const missing = [];

  if (!env.resendApiKey) {
    missing.push("RESEND_API_KEY");
  }
  if (!env.contactToEmail) {
    missing.push("CONTACT_TO_EMAIL");
  }
  if (!env.contactFromEmail) {
    missing.push("CONTACT_FROM_EMAIL");
  }

  return {
    valid: missing.length === 0,
    missing,
  };
}
