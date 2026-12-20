"use client";
import { useTranslations } from "next-intl";
import { StaffShell } from "@/components/layout/shells";
import { Button } from "@/components/ui/button";

export default function StaffError({ reset }: { reset: () => void }) {
  const t = useTranslations();
  return <StaffShell><p role="alert">{t("staff.failure")}</p>
    <Button onClick={reset}>{t("common.retry")}</Button></StaffShell>;
}
