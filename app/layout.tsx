import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Family Calendar",
  description: "Shared family events and meals calendar"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900">
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-6">
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
