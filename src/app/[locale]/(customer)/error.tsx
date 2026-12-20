"use client";

import { CustomerShell } from "@/components/layout/shells";
import { StateMessage } from "@/components/feedback/states";

export default function CustomerError({ reset }: { reset: () => void }) {
  return <CustomerShell><StateMessage state="error" retry={reset} /></CustomerShell>;
}
