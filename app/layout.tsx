import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chizzychops & Grillz | African Dishes & Grills in Lagos",
  description: "Fresh, tasty home-made African meals, grills & fast delivery in Lagos. Women-owned. 4.9★ rated. Order on WhatsApp today!",
  keywords: "African food Lagos, grilled chicken Lagos, home-made meals Akowonjo, food delivery Alimosho, restaurant Lagos",
  openGraph: {
    title: "Chizzychops & Grillz – Delicious African Meals in Lagos",
    description: "Fresh, tasty, and delivered fast to your doorstep.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
