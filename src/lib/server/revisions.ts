import { createHash } from "node:crypto";
import type { Store } from "@/types/store";

export function storeRevision(store: Store) {
  return '"' + createHash("sha256").update(JSON.stringify(store)).digest("hex") + '"';
}
