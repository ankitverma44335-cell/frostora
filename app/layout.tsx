import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SONI CLOTHES | Clothing for Men, Women & Kids",
  description: "Explore everyday and occasion clothing for men, women and kids at SONI CLOTHES.",
  verification: {
    google: "uwyROsJeFg-0UbAXiDEgvahFRgd2m7i_fwS0YNpMGwA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
