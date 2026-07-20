import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GoalStrand",
  description: "A modular progress cockpit for daily execution, blueprints, and historical momentum."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
