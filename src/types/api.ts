import { z } from "zod";

export const ApiErrorCode = z.enum([
  "ITEM_SOLD_OUT",
  "PRICE_CHANGED",
  "STORE_CLOSED",
  "OUT_OF_ZONE",
  "BELOW_MINIMUM",
  "VALIDATION",
  "RATE_LIMITED",
  "NOT_FOUND",
  "UNAUTHORIZED",
  "CONFLICT",
  "INTERNAL",
]);
export type ApiErrorCode = z.infer<typeof ApiErrorCode>;

export const ApiErrorBody = z.object({
  code: ApiErrorCode,
  message: z.string().regex(/^error\.[A-Z_]+$/),
  details: z.record(z.string(), z.unknown()).optional(),
});
export type ApiErrorBody = z.infer<typeof ApiErrorBody>;

export const ApiErrorResponse = z.object({
  error: ApiErrorBody,
});
export type ApiErrorResponse = z.infer<typeof ApiErrorResponse>;
