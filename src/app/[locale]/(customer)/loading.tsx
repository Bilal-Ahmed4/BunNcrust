import { CustomerShell } from "@/components/layout/shells";
import { Skeleton } from "@/components/feedback/states";

export default function Loading() {
  return <CustomerShell><Skeleton /></CustomerShell>;
}
