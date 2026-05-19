import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SaaS MRR Cohort Analyzer — Analyze Cohorts & Predict Churn",
  description: "Connect to Stripe to generate cohort analysis, churn predictions, and revenue retention insights for your SaaS business."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f2ce8441-8a6b-4655-a8d8-3098f3267c1b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
