import { CustomerProvider } from "@/components/customer/shared";
import { routing } from "@/lib/i18n/routing";

// Keep static generation scoped to public pages. Staff pages need a session.
export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <CustomerProvider>{children}</CustomerProvider>;
}
