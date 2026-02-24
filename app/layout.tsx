import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lime Window Cleaning",
  description: "Insured, property-safe residential window cleaning with instant online quotes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
