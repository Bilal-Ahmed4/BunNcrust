import { z } from "zod";
import { LocaleCode } from "@/types/order";

// The routed locale takes precedence when following a direct link.
export const Preferences = z.object({
  locale: LocaleCode.optional(),
  theme: z.enum(["system", "light", "dark", "hc"]).default("system"),
  textStep: z.number().int().min(0).max(3).default(0),
  reduceMotion: z.boolean().default(false),
}).strict();
export type Preferences = z.infer<typeof Preferences>;

export const scales = [1, 1.15, 1.3, 1.5] as const;
export const preferenceKey = "bnc:display:v1";

export function loadPreferences(storage: Pick<Storage, "getItem">): Preferences {
  const raw = storage.getItem(preferenceKey);
  return Preferences.parse(raw ? JSON.parse(raw) : {});
}
