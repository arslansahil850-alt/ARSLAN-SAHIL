import { NextResponse } from "next/server";

const BASE_SECURITY_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "X-Content-Type-Options": "nosniff",
};

function mergeHeaders(extraHeaders) {
  return {
    ...BASE_SECURITY_HEADERS,
    ...extraHeaders,
  };
}

export function jsonSuccess(message, data = undefined, status = 200, headers = {}) {
  const body = {
    ok: true,
    message,
    ...(data !== undefined ? { data } : {}),
  };

  return NextResponse.json(body, {
    status,
    headers: mergeHeaders(headers),
  });
}

export function jsonError(
  code,
  message,
  status = 400,
  { fields = undefined, headers = {} } = {}
) {
  const body = {
    ok: false,
    error: {
      code,
      message,
      ...(fields && Object.keys(fields).length > 0 ? { fields } : {}),
    },
  };

  return NextResponse.json(body, {
    status,
    headers: mergeHeaders(headers),
  });
}

export function methodNotAllowed(allowedMethods = ["POST"]) {
  return jsonError("METHOD_NOT_ALLOWED", "Method not allowed.", 405, {
    headers: {
      Allow: allowedMethods.join(", "),
    },
  });
}
