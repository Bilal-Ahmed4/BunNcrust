import { z } from "zod";
import { ApiErrorCode } from "./api";
import { LocaleCode } from "./order";

export const TestEventType = z.enum([
  "task_started",
  "task_completed",
  "task_failed",
  "tap",
  "mis_tap",
  "error_shown",
  "undo_triggered",
  "locale_switched",
]);
export type TestEventType = z.infer<typeof TestEventType>;

export const TestEvent = z.object({
  id: z.string().uuid(),
  sessionId: z.string().uuid(),
  participantCode: z.string().regex(/^P\d{2,}$/),
  taskId: z.string().regex(/^T[1-9]\d?$/),
  type: TestEventType,
  at: z.string().datetime(),
  meta: z.object({
    locale: LocaleCode.optional(),
    error: ApiErrorCode.optional(),
    elapsedMs: z.number().int().nonnegative().optional(),
  }).strict().optional(),
}).strict();
export type TestEvent = z.infer<typeof TestEvent>;

export const TestSession = z.object({
  id: z.string().uuid(),
  participantCode: z.string().regex(/^P\d{2,}$/),
  locale: LocaleCode,
  startedAt: z.string().datetime(),
  endedAt: z.string().datetime().optional(),
  events: z.array(TestEvent).default([]),
}).strict().refine((session) => session.events.every(
  (event) => event.sessionId === session.id && event.participantCode === session.participantCode
), "event_session_mismatch");
export type TestSession = z.infer<typeof TestSession>;
