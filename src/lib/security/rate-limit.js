import crypto from "node:crypto";

const GLOBAL_STORE_KEY = "__arslanPortfolioRateLimitStore";
const MAX_STORE_ENTRIES = 1000;

function getStore() {
  if (!globalThis[GLOBAL_STORE_KEY]) {
    globalThis[GLOBAL_STORE_KEY] = {
      requests: new Map(),
      duplicates: new Map(),
    };
  }
  return globalThis[GLOBAL_STORE_KEY];
}

function pruneStore(store, now, windowMs) {
  const cutoff = now - windowMs;

  for (const [key, timestamps] of store.requests.entries()) {
    const active = timestamps.filter((ts) => ts > cutoff);
    if (active.length === 0) {
      store.requests.delete(key);
    } else if (active.length !== timestamps.length) {
      store.requests.set(key, active);
    }
  }

  for (const [fingerprint, expiresAt] of store.duplicates.entries()) {
    if (expiresAt <= now) {
      store.duplicates.delete(fingerprint);
    }
  }

  if (store.requests.size > MAX_STORE_ENTRIES) {
    const oldestKey = store.requests.keys().next().value;
    if (oldestKey !== undefined) {
      store.requests.delete(oldestKey);
    }
  }

  if (store.duplicates.size > MAX_STORE_ENTRIES) {
    const oldestKey = store.duplicates.keys().next().value;
    if (oldestKey !== undefined) {
      store.duplicates.delete(oldestKey);
    }
  }
}

export function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp.slice(0, 64);
    }
  }

  const realIp =
    request.headers.get("x-real-ip") || request.headers.get("cf-connecting-ip");
  if (realIp) {
    return realIp.trim().slice(0, 64);
  }

  return "unknown";
}

export function checkRateLimit(
  ip,
  { maxRequests = 5, windowMs = 15 * 60 * 1000, now = Date.now() } = {}
) {
  const store = getStore();
  if (store.requests.size > 100 || store.duplicates.size > 100) {
    pruneStore(store, now, windowMs);
  }

  const key = `ip:${ip}`;
  const cutoff = now - windowMs;
  const recent = (store.requests.get(key) || []).filter((ts) => ts > cutoff);

  if (recent.length >= maxRequests) {
    const oldestActive = recent[0];
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestActive + windowMs - now) / 1000)
    );
    store.requests.set(key, recent);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  store.requests.set(key, recent);

  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - recent.length),
    retryAfterSeconds: 0,
  };
}

export function createSubmissionFingerprint({ ip, email, subject, message }) {
  const normalized = [
    ip,
    email.toLowerCase(),
    subject.toLowerCase(),
    message.replace(/\s+/g, " ").toLowerCase(),
  ].join("|");

  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export function isDuplicateSubmission(fingerprint, now = Date.now()) {
  const store = getStore();
  const expiresAt = store.duplicates.get(fingerprint);

  if (!expiresAt) {
    return false;
  }

  if (expiresAt <= now) {
    store.duplicates.delete(fingerprint);
    return false;
  }

  return true;
}

export function recordSubmissionFingerprint(
  fingerprint,
  duplicateWindowMs = 5 * 60 * 1000,
  now = Date.now()
) {
  const store = getStore();
  store.duplicates.set(fingerprint, now + duplicateWindowMs);
}

export function resetRateLimitStore() {
  const store = getStore();
  store.requests.clear();
  store.duplicates.clear();
}
