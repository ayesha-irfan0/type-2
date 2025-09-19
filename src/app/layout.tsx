import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Brew Haven",
  description: "Freshly brewed coffee, crafted with love",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-amber-50 text-gray-900">
        {/* Navbar */}
        <header className="w-full bg-white shadow-sm border-b">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4 text-sm">
            <h1 className="font-bold text-xl text-amber-700">Brew Haven</h1>
            <div className="flex gap-6 text-gray-700">
              <Link href="/" className="hover:text-amber-700">Home</Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        {children}
      </body>
    </html>
  );
}
