
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jhadeswar Engineering College | Balasore, Odisha",
  description:
    "Official website of Jhadeswar Engineering College, Balasore. Explore engineering courses, admissions, campus facilities and notices.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
