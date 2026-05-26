import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xiaomi Supply Chain Tracker",
  description: "Blockchain-powered supply chain tracking for Xiaomi products",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
