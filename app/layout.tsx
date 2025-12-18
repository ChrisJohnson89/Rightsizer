import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RightSizer",
  description: "Stateless scaffold for EC2 right-sizing reports"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
