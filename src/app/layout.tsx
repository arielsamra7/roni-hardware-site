import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "הנישה של רוני | חומרי בניין וכלי עבודה במודיעין",
  description:
    "הנישה של רוני - חנות חומרי בניין, אספקה טכנית וכלי עבודה במודיעין. שירות אישי, ייעוץ מקצועי, מחירים הוגנים ומבחר רחב.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
