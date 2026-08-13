import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { A11yPreferencesProvider } from "@/components/A11yPreferences";
import { Cursor } from "@/components/Cursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Set NEXT_PUBLIC_SITE_URL to the production origin when it is available.
// Keeping this unset avoids publishing localhost or an invented canonical URL.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Veyra Biotechnologies",
    template: "%s | Veyra Biotechnologies",
  },
  description:
    "Veyra Biotechnologies explores cellular research, precision therapeutics, and biological discovery.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Veyra Biotechnologies",
    description:
      "Veyra Biotechnologies explores cellular research, precision therapeutics, and biological discovery.",
    url: "/",
    siteName: "Veyra Biotechnologies",
    locale: "en_US",
    type: "website",
    ...(siteUrl ? { images: ["/brand-assets/og-image.png"] } : {}),
  },
  twitter: {
    card: "summary",
    title: "Veyra Biotechnologies",
    description:
      "Veyra Biotechnologies explores cellular research, precision therapeutics, and biological discovery.",
    ...(siteUrl ? { images: ["/brand-assets/og-image.png"] } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body>
        <A11yPreferencesProvider>
          {children}
          <Cursor />
        </A11yPreferencesProvider>
      </body>
    </html>
  );
}
