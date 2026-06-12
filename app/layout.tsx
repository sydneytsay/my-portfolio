import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sydney Tsay — Creative Portfolio",
  description:
    "Graphic designer, illustrator, and visual artist. Work that lives at the intersection of form and feeling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#f8f7f4] text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
