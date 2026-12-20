import { randomBytes, randomInt } from "node:crypto";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

// Run a localhost-only demonstration without persisting PINs in the checkout.
if (!process.stdout.isTTY) throw new Error("Start the staff demo in a private interactive terminal.");
const manager = randomInt(100000, 500000);
const counter = randomInt(500000, 1000000);
const study = process.argv.includes("--study") ? randomInt(10000000, 99999999) : undefined;
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const child = spawn(process.execPath, [next, "dev", "--hostname", "127.0.0.1", "--port", "3000"], {
  stdio: "inherit",
  env: {
    ...process.env,
    REPOSITORY: "memory",
    TEST_MODE_PIN: study ? String(study) : "",
    NEXT_PUBLIC_DEMO_MODE: "true",
    STAFF_SESSION_SECRET: randomBytes(32).toString("hex"),
    STAFF_PINS: "manager:" + manager + ",counter:" + counter,
  },
});
console.log("Temporary demo PINs for this run only. Keep this terminal private.");
console.log("Manager", manager, "  Counter", counter);
console.log("http://127.0.0.1:3000/en/staff   http://127.0.0.1:3000/ur/staff");
if (study) console.log("Facilitator", study, "http://127.0.0.1:3000/en/test   http://127.0.0.1:3000/ur/test");
child.once("exit", code => { process.exitCode = code ?? 1; });
