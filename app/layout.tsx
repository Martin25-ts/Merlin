import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MERLIN Dashboard",
  description: "Merchant Livin Intelligence"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
