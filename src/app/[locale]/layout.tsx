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

const arabic = localFont({
  src: [
    { path: "../../styles/fonts/NotoSansArabic-Regular.ttf", weight: "400" },
    { path: "../../styles/fonts/NotoSansArabic-Bold.ttf", weight: "700" },
  ],
  display: "swap",
  preload: false,
  variable: "--font-arabic",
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
    <html lang={locale} dir={dir} className={`${inter.variable} ${arabic.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages} timeZone="Asia/Karachi">
          <DisplayProvider><Recorder />{children}</DisplayProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
