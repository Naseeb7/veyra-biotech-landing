import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Cursor } from "@/components/Cursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Veyra Biotechnologies",
  description:
    "Veyra Biotechnologies explores cellular research, precision therapeutics, and biological discovery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body>
        {children}
        <Cursor />
      </body>
    </html>
  );
}
