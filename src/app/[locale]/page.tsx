import { getTranslations } from "next-intl/server";

export default async function HomePage() {
  const t = await getTranslations("app");
  const isDemo = process.env.NEXT_PUBLIC_DEMO_MODE !== "false";

  return (
    <main className="mx-auto max-w-2xl p-6 space-y-4">
      {isDemo ? (
        <aside
          role="note"
          className="rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[var(--warning-bg)] p-3 text-sm font-medium text-[var(--warning)]"
        >
          {t("demoBanner")}
        </aside>
      ) : null}
      <h1 className="text-2xl font-bold">{t("name")}</h1>
      <p className="text-base text-[var(--text-muted)]">{t("p0Notice")}</p>
    </main>
  );
}
