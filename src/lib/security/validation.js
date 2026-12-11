export const ALLOWED_TOPICS = [
  "Project Discussion",
  "Professional Collaboration",
  "Learning Collaboration",
  "Feedback & General Inquiry",
];

export const MAX_BODY_BYTES = 16 * 1024;
export const MAX_URLS_IN_MESSAGE = 5;

const EMAIL_REGEX =
  /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

const SINGLE_LINE_CONTROL_CHARS = /[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g;
const MULTILINE_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g;
const URL_REGEX = /\b(?:https?:\/\/|www\.)\S+/gi;

const HTML_ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

export function sanitizeSingleLine(value) {
  return String(value)
    .replace(SINGLE_LINE_CONTROL_CHARS, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sanitizeMultiline(value) {
  return String(value)
    .replace(/\r\n?/g, "\n")
    .replace(MULTILINE_CONTROL_CHARS, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function parseJsonBody(request) {
  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      status: 415,
      code: "UNSUPPORTED_MEDIA_TYPE",
      message: "Content-Type must be application/json.",
    };
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return {
        ok: false,
        status: 413,
        code: "PAYLOAD_TOO_LARGE",
        message: "Request payload exceeds the maximum allowed size.",
      };
    }
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return {
      ok: false,
      status: 400,
      code: "INVALID_REQUEST",
      message: "Unable to read request body.",
    };
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return {
      ok: false,
      status: 413,
      code: "PAYLOAD_TOO_LARGE",
      message: "Request payload exceeds the maximum allowed size.",
    };
  }

  if (!rawBody.trim()) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_JSON",
      message: "Request body is required.",
    };
  }

  let parsed;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return {
      ok: false,
      status: 400,
      code: "INVALID_JSON",
      message: "Malformed JSON payload.",
    };
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PAYLOAD",
      message: "Request body must be a JSON object.",
    };
  }

  return { ok: true, data: parsed };
}

export function validateContactPayload(payload) {
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return {
      ok: false,
      status: 400,
      code: "SPAM_DETECTED",
      message: "Your submission could not be processed.",
    };
  }

  const fields = {};

  const rawName = typeof payload.name === "string" ? sanitizeSingleLine(payload.name) : "";
  if (!rawName) {
    fields.name = "Please enter your name.";
  } else if (rawName.length < 2) {
    fields.name = "Name must be at least 2 characters.";
  } else if (rawName.length > 100) {
    fields.name = "Name must be 100 characters or fewer.";
  }

  const rawEmail =
    typeof payload.email === "string" ? sanitizeSingleLine(payload.email).toLowerCase() : "";
  if (!rawEmail) {
    fields.email = "Please enter your email address.";
  } else if (
    rawEmail.length > 254 ||
    rawEmail.includes("..") ||
    !EMAIL_REGEX.test(rawEmail)
  ) {
    fields.email = "Please enter a valid email address.";
  }

  const rawTopic = typeof payload.topic === "string" ? sanitizeSingleLine(payload.topic) : "";
  if (!rawTopic || !ALLOWED_TOPICS.includes(rawTopic)) {
    fields.topic = "Please select a valid inquiry topic.";
  }

  const rawSubject =
    typeof payload.subject === "string" ? sanitizeSingleLine(payload.subject) : "";
  if (!rawSubject) {
    fields.subject = "Please enter a message subject.";
  } else if (rawSubject.length < 3) {
    fields.subject = "Subject must be at least 3 characters.";
  } else if (rawSubject.length > 150) {
    fields.subject = "Subject must be 150 characters or fewer.";
  }

  const rawMessage =
    typeof payload.message === "string" ? sanitizeMultiline(payload.message) : "";
  if (!rawMessage) {
    fields.message = "Please enter your message.";
  } else if (rawMessage.length < 10) {
    fields.message = "Message must be at least 10 characters.";
  } else if (rawMessage.length > 5000) {
    fields.message = "Message must be 5000 characters or fewer.";
  } else {
    const urlMatches = rawMessage.match(URL_REGEX);
    if (urlMatches && urlMatches.length > MAX_URLS_IN_MESSAGE) {
      fields.message = "Please reduce the number of links in your message.";
    }
  }

  if (Object.keys(fields).length > 0) {
    const firstMessage = Object.values(fields)[0];
    return {
      ok: false,
      status: 400,
      code: "VALIDATION_ERROR",
      message: firstMessage,
      fields,
    };
  }

  return {
    ok: true,
    data: {
      name: rawName,
      email: rawEmail,
      topic: rawTopic,
      subject: rawSubject,
      message: rawMessage,
    },
  };
}
