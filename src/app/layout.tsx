import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  manifest: "/manifest.webmanifest",
  title: "Bun N Crust — Mobile Ordering Prototype",
  description:
    "Bilingual (English/Urdu), accessible mobile-first ordering prototype for Bun N Crust (H-13, Islamabad).",
};

/** Pinch-zoom MUST remain enabled (WCAG 1.4.4). Never set userScalable: false or maximumScale < 5. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
