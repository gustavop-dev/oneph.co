import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "oneph.co | Portfolio",
    template: "%s | oneph.co",
  },
  description: "Portfolio y blog personal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={inter.className}>
      <body className="min-h-screen bg-white text-gray-900 antialiased">
        <header className="border-b border-gray-100">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a href="/" className="text-xl font-bold tracking-tight">
              oneph<span className="text-blue-600">.co</span>
            </a>
            <div className="flex gap-6 text-sm font-medium text-gray-600">
              <a href="/" className="hover:text-gray-900 transition-colors">
                Inicio
              </a>
              <a href="/blog" className="hover:text-gray-900 transition-colors">
                Blog
              </a>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-auto border-t border-gray-100 py-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} oneph.co — Todos los derechos reservados.
        </footer>
      </body>
    </html>
  );
}
