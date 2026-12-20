import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import localFont from "next/font/local";
import { Recorder } from "@/components/test/recorder";
import { DisplayProvider } from "@/components/a11y/display";
import { notFound } from "next/navigation";
import { isRtlLocale, routing } from "@/lib/i18n/routing";

const inter = localFont({
  src: "../../styles/fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-latin",
});

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const dir = isRtlLocale(locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} className={inter.variable}>
      {locale === "ur" && <head>
        <link rel="preload" href="/fonts/NotoSansArabic-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/NotoSansArabic-Bold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>}
      <body>
        <NextIntlClientProvider messages={messages} timeZone="Asia/Karachi">
          <DisplayProvider><Recorder />{children}</DisplayProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
