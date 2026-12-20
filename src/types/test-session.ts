import { z } from "zod";
import { ApiErrorCode } from "./api";
import { LocaleCode } from "./order";

export const Code = z.string().regex(/^(P|ST)\d{2,3}$/);
export const Task = z.enum(["T1","T2","T3","T4","T5","T6","T7","T8","T9","T10"]);
export type Task = z.infer<typeof Task>;
export const Signal = z.enum(["tap","error_shown","back","undo_triggered","locale_switched"]);
export const Tag = z.enum(["mis_tap","slip","mistake","navigation","help","recovered","unresolved"]);
export const Outcome = z.enum(["success","assisted","fail","stopped"]);
export const TestEventType = z.enum([...Signal.options, ...Tag.options,
  "task_started", "task_completed", "task_failed", "task_stopped"]);
export type TestEventType = z.infer<typeof TestEventType>;
const uuid = z.string().uuid();
const iso = z.string().datetime();
export const TestEvent = z.object({
  id: uuid, sessionId: uuid, participantCode: Code, taskId: Task,
  type: TestEventType, at: iso,
  meta: z.object({
    locale: LocaleCode.optional(), error: ApiErrorCode.optional(),
    elapsedMs: z.number().int().nonnegative().optional(),
  }).strict().optional(),
}).strict();
export type TestEvent = z.infer<typeof TestEvent>;
export const Rating = z.number().int().min(1).max(5);
export const Answers = z.array(Rating.nullable()).length(10);
export const Result = z.object({
  taskId: Task, startedAt: iso, stoppedAt: iso.optional(),
  outcome: Outcome.optional(), seq: z.number().int().min(1).max(7).nullable().optional(),
}).strict();
export type Result = z.infer<typeof Result>;
const Base = z.object({
  id: uuid, participantCode: Code, locale: LocaleCode, startedAt: iso, endedAt: iso.optional(),
  kind: z.enum(["pilot","customer","staff"]), consent: z.literal(true),
  tasks: z.array(Result), sus: Answers, events: z.array(TestEvent).default([]),
}).strict();
export const TestSession = Base.refine(session => session.events.every(event =>
  event.sessionId === session.id && event.participantCode === session.participantCode
), "event_session_mismatch");
export type TestSession = z.infer<typeof TestSession>;

const session = z.object({ id: uuid }).strict();
const task = session.extend({ taskId: Task });
export const Command = z.discriminatedUnion("action", [
  z.object({ action: z.literal("login"), pin: z.string().regex(/^\d{4,8}$/) }).strict(),
  z.object({ action: z.literal("logout") }).strict(),
  Base.pick({ participantCode: true, kind: true, consent: true, locale: true }).extend({ action: z.literal("create") }),
  task.extend({ action: z.literal("start") }),
  task.extend({ action: z.literal("tag"), tag: Tag, eventId: uuid }),
  task.extend({ action: z.literal("stop") }),
  task.extend({ action: z.literal("rate"), outcome: Outcome, seq: Result.shape.seq.unwrap() }),
  session.extend({ action: z.literal("finish"), sus: Answers }),
  session.extend({ action: z.literal("reset"), confirm: z.literal(true) }),
]);
export type Command = z.infer<typeof Command>;
export const Reading = z.object({
  session: TestSession.nullable(), join: uuid.nullable(), online: z.boolean(), now: iso,
}).strict();
export type Reading = z.infer<typeof Reading>;
export const SignalInput = z.object({
  code: Code, locale: LocaleCode, event: z.object({ id: uuid, type: Signal }).strict().optional(),
}).strict();
