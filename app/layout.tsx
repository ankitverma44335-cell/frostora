import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SONI CLOTHES — FROSTORA Street & Premium",
  description: "Shop 54 demo styles across Men, Women and Kids at Soni Clothes, with FROSTORA Street and Premium collections.",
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
