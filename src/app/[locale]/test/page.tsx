import { Facilitator } from "@/components/test/facilitator";
import "./study.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Bun N Crust · Facilitator", robots: { index: false, follow: false },
  referrer: "no-referrer" as const,
};

export default function TestPage() {
  return <Facilitator />;
}
