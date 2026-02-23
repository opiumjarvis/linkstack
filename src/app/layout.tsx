import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkStack - Your Link in Bio",
  description: "Create your personalized link page",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
