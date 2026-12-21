import { hasArtwork } from "@/lib/ui/artwork";
import type { Metadata } from "next";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]
    ?? (host.startsWith("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
  const baseUrl = new URL(`${protocol}://${host}`);
  const title = `Apex F1 | ${new Date().getUTCFullYear()} Race Centre`;
  const image = hasArtwork("/og.png") ? new URL("/og.png", baseUrl) : undefined;
  const description = "Follow Formula 1 standings, session timing, drivers and teams in this unofficial race centre.";

  return {
    metadataBase: baseUrl,
    title: { default: title, template: "%s | Apex F1" },
    description,
    openGraph: {
      type: "website",
      url: baseUrl,
      siteName: "Apex F1 Race Centre",
      title,
      description,
      images: image ? [{ url: image, width: 1792, height: 1024, alt: "Apex F1 Race Centre" }] : undefined
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined
    }
  };
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
