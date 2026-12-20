import { Answers, type Result, type TestSession } from "@/types/test-session";

export function susScore(input: unknown) {
  const answers = Answers.parse(input);
  if (answers.includes(null)) return null;
  return answers.reduce<number>((sum, n, i) => sum + (i % 2 === 0 ? n! - 1 : 5 - n!), 0) * 2.5;
}

export function totals(session: TestSession, task: Result) {
  const events = session.events.filter(e => e.taskId === task.taskId);
  const count = (type: string) => events.filter(e => e.type === type).length;
  return {
    durationMs: task.stoppedAt ? Date.parse(task.stoppedAt) - Date.parse(task.startedAt) : null,
    taps: count("tap"), validation: count("error_shown"), back: count("back"),
    undo: count("undo_triggered"), language: count("locale_switched"),
    mis_tap: count("mis_tap"), slip: count("slip"), mistake: count("mistake"),
    navigation: count("navigation"), help: count("help"), recovered: count("recovered"), unresolved: count("unresolved"),
  };
}

export function report(session: TestSession) {
  return { ...session, score: susScore(session.sus),
    tasks: session.tasks.map(task => ({ ...task, ...totals(session, task) })) };
}

export function csv(session: TestSession) {
  const { tasks, score } = report(session);
  // All cells come from strict, closed contracts. Empty ratings stay empty.
  const rows = tasks.map(task => ({
    participant: session.participantCode, kind: session.kind, locale: session.locale,
    sessionId: session.id, sessionStart: session.startedAt, sessionEnd: session.endedAt,
    taskId: task.taskId, start: task.startedAt, stop: task.stoppedAt,
    outcome: task.outcome, seq: task.seq, ...totals(session, task),
    ...Object.fromEntries(session.sus.map((n,i) => ["Q" + (i+1), n])), SUS: score,
  }));
  return [Object.keys(rows[0]!).join(","), ...rows.map(r => Object.values(r).join(","))].join("\r\n") + "\r\n";
}
