import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suprathik.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Suprathik Vinayakula | Software Engineer",
    template: "%s | Suprathik Vinayakula",
  },
  description:
    "Software engineer building fast, reliable distributed systems, cloud platforms, and applied AI experiences.",
  keywords: [
    "Suprathik Vinayakula",
    "software engineer",
    "backend engineer",
    "distributed systems",
    "cloud engineering",
  ],
  authors: [{ name: "Suprathik Vinayakula" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: "Suprathik Vinayakula | Software Engineer",
    description:
      "A software engineering portfolio focused on reliable systems, performance, and applied AI.",
    siteName: "Suprathik Vinayakula",
  },
  twitter: {
    card: "summary",
    title: "Suprathik Vinayakula | Software Engineer",
    description:
      "A software engineering portfolio focused on reliable systems, performance, and applied AI.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101923",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
