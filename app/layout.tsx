import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bharat Ledger | Civic Intelligence for India",
  description:
    "AI-powered civic intelligence, governance transparency, policy impact, history, fact-checking, and public accountability dashboard for India."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
