import { getContactEnv } from "@/lib/config/env";
import { sendContactEmails } from "@/lib/email/resend";
import {
  checkRateLimit,
  createSubmissionFingerprint,
  getClientIp,
  isDuplicateSubmission,
  recordSubmissionFingerprint,
} from "@/lib/security/rate-limit";
import { parseJsonBody, validateContactPayload } from "@/lib/security/validation";
import {
  jsonError,
  jsonSuccess,
  methodNotAllowed,
} from "@/lib/utils/api-response";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isAllowedOrigin(request, env) {
  const originHeader = request.headers.get("origin");
  if (!originHeader) {
    return true;
  }

  let parsedOrigin;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  const normalizedOrigin = parsedOrigin.origin.replace(/\/+$/, "");
  if (env.allowedOrigins.length > 0 && env.allowedOrigins.includes(normalizedOrigin)) {
    return true;
  }

  const requestHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  if (requestHost && parsedOrigin.host.toLowerCase() === requestHost) {
    return true;
  }

  return false;
}

export async function POST(request) {
  try {
    const env = getContactEnv();

    if (!isAllowedOrigin(request, env)) {
      return jsonError("FORBIDDEN", "Request origin is not allowed.", 403);
    }

    const bodyResult = await parseJsonBody(request);
    if (!bodyResult.ok) {
      return jsonError(bodyResult.code, bodyResult.message, bodyResult.status);
    }

    const clientIp = getClientIp(request);
    const rateLimit = checkRateLimit(clientIp, {
      maxRequests: env.rateLimitMaxRequests,
      windowMs: env.rateLimitWindowMs,
    });

    if (!rateLimit.allowed) {
      return jsonError(
        "RATE_LIMITED",
        "Too many messages sent recently. Please wait a few minutes before trying again.",
        429,
        {
          headers: {
            "Retry-After": String(rateLimit.retryAfterSeconds),
          },
        }
      );
    }

    const validation = validateContactPayload(bodyResult.data);
    if (!validation.ok) {
      return jsonError(validation.code, validation.message, validation.status, {
        fields: validation.fields,
      });
    }

    const fingerprint = createSubmissionFingerprint({
      ip: clientIp,
      email: validation.data.email,
      subject: validation.data.subject,
      message: validation.data.message,
    });

    if (isDuplicateSubmission(fingerprint)) {
      return jsonError(
        "DUPLICATE_SUBMISSION",
        "This message was already sent recently. Please wait a few minutes before submitting again.",
        409
      );
    }

    const delivery = await sendContactEmails(validation.data, env);
    if (!delivery.ok) {
      if (!delivery.configured) {
        return jsonError(
          "SERVICE_UNAVAILABLE",
          "The contact service is temporarily unavailable. Please reach out via direct email.",
          503
        );
      }

      return jsonError(
        "DELIVERY_FAILED",
        "Unable to deliver your message right now. Please try again later or reach out via direct email.",
        502
      );
    }

    recordSubmissionFingerprint(fingerprint, env.duplicateWindowMs);

    const successMessage = delivery.confirmationSent
      ? "Your message has been sent successfully. A confirmation email has been sent to your inbox."
      : "Your message has been sent successfully. Thank you for reaching out!";

    return jsonSuccess(successMessage, {
      submitted: true,
      confirmationSent: delivery.confirmationSent,
    });
  } catch (error) {
    console.error("Unhandled contact API error:", error?.message || "Unknown error");
    return jsonError(
      "INTERNAL_ERROR",
      "An unexpected error occurred while processing your message. Please try again later.",
      500
    );
  }
}

export function GET() {
  return methodNotAllowed(["POST"]);
}

export function PUT() {
  return methodNotAllowed(["POST"]);
}

export function PATCH() {
  return methodNotAllowed(["POST"]);
}

export function DELETE() {
  return methodNotAllowed(["POST"]);
}

export function OPTIONS() {
  return methodNotAllowed(["POST"]);
}

export function HEAD() {
  return methodNotAllowed(["POST"]);
}
