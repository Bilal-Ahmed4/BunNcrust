import { withRepository } from "@/lib/server/redis";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { sessionFor, staffCookie } from "@/lib/server/staff-session";
import { Console, type Screen } from "./console";
import { Login } from "./login";

export type StaffParams = { params: Promise<{ locale: string }> };

export async function staffPage({ params }: StaffParams, screen: Screen | "login") {
  const { locale } = await params;
  setRequestLocale(locale);
  const token = (await cookies()).get(staffCookie)?.value;
  const session = token ? await withRepository(async () => sessionFor(token)) : undefined;
  const base = "/" + locale + "/staff/";
  if (!session) {
    if (screen !== "login") redirect(base + "login");
    return <Login />;
  }
  if (screen === "login") redirect(base + "orders");
  if (screen === "settings" && session.role !== "manager") redirect(base + "menu");
  return <Console role={session.role} screen={screen} />;
}
