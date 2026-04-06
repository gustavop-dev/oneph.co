import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteWrapper from "@/components/SiteWrapper";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "oneph.co | Wedding Photography",
    template: "%s | oneph.co",
  },
  description:
    "Easton, Pennsylvania based wedding photographer capturing moments between moments. Intimate, candid & timeless photography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={playfair.className}>
      <body suppressHydrationWarning>
        <SiteWrapper>
          {/* Navigation */}
          <nav className="nav">
            <a href="/" className="nav-logo">
              oneph.co
            </a>
            <ul className="nav-links">
              <li>
                <a href="#portfolio">work</a>
              </li>
              <li>
                <a href="#pricing">pricing</a>
              </li>
              <li>
                <a href="/blog">stories</a>
              </li>
              <li>
                <a href="#contact">contact</a>
              </li>
            </ul>
          </nav>

          <main>{children}</main>

          {/* Footer */}
          <footer className="site-footer">
            <div className="footer-top">
              <p className="footer-tagline">
                easton based wedding photographer
                <br />
                capturing moments between <em>moments</em>
              </p>
              <ul className="footer-nav">
                <li>
                  <a href="/">home</a>
                </li>
                <li>
                  <a href="#portfolio">work</a>
                </li>
                <li>
                  <a href="#pricing">pricing</a>
                </li>
                <li>
                  <a href="/blog">stories</a>
                </li>
                <li>
                  <a href="#contact">contact</a>
                </li>
              </ul>
            </div>
            <div className="footer-bottom">
              <a href="/" className="footer-logo">
                oneph.co
              </a>
              <span className="footer-copy">
                &copy; {new Date().getFullYear()} oneph.co &mdash; all rights
                reserved &mdash; easton, pennsylvania
              </span>
            </div>
          </footer>
        </SiteWrapper>
      </body>
    </html>
  );
}
