import { NextResponse } from "next/server";
import { type ApiErrorCode, ApiErrorResponse } from "@/types/api";

const STATUS_MAP: Record<ApiErrorCode, number> = {
  ITEM_SOLD_OUT: 409,
  PRICE_CHANGED: 409,
  STORE_CLOSED: 409,
  OUT_OF_ZONE: 422,
  BELOW_MINIMUM: 422,
  VALIDATION: 400,
  RATE_LIMITED: 429,
  NOT_FOUND: 404,
  UNAUTHORIZED: 401,
  CONFLICT: 409,
  INTERNAL: 500,
};

export function apiErrorBody(
  code: ApiErrorCode,
  details?: Record<string, unknown>
): ApiErrorResponse {
  return ApiErrorResponse.parse({
    error: {
      code,
      message: code === "VALIDATION" && details?.reason === "price_tbc"
        ? "error.PRICE_TBC"
        : `error.${code}`,
      ...(details ? { details } : {}),
    },
  });
}

export function apiErrorResponse(
  code: ApiErrorCode,
  details?: Record<string, unknown>
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(apiErrorBody(code, details), {
    status: STATUS_MAP[code],
  });
}
