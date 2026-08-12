import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobList54",
  description: "Mobile-first job list built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
