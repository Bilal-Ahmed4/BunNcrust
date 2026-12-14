import { z } from "zod";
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
  id: z.string().min(1),
  sessionId: z.string().min(1),
  participantCode: z.string().regex(/^P\d{2,}$/),
  taskId: z.string().min(1),
  type: TestEventType,
  at: z.string().datetime(),
  meta: z.record(z.string(), z.unknown()).optional(),
});
export type TestEvent = z.infer<typeof TestEvent>;

export const TestSession = z.object({
  id: z.string().min(1),
  participantCode: z.string().regex(/^P\d{2,}$/),
  locale: LocaleCode,
  startedAt: z.string().datetime(),
  endedAt: z.string().datetime().optional(),
  events: z.array(TestEvent).default([]),
});
export type TestSession = z.infer<typeof TestSession>;
