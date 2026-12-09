import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SadLink — SOCIAL. STREAM. GAMING.",
  description: "Your digital world starts here."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
