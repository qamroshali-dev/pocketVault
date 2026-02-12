import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PocketVault | mypocketvault.space - Secure & Offline",
  description: "Secure your digital life with elegance. An open-source, offline-first expense tracker and password manager at mypocketvault.space.",
  verification: {
    google: "_wtMzrHowO7oDihkqk7VdzLv-hyLQOtb6Mv1TEXJb40",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav className="navbar">
          <Link href="/" className="nav-logo">PocketVault</Link>
          <div className="nav-links">
            <Link href="/features" className="nav-link">Features</Link>
            <Link href="/security" className="nav-link">Security</Link>
            <Link href="/privacy" className="nav-link">Privacy</Link>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-brand">
              <Link href="/" className="footer-logo">PocketVault</Link>
              <p style={{ color: '#666', fontSize: '0.9rem', maxWidth: '300px' }}>
                Secure, offline, and open-source. Your digital vault for passwords and expenses.
              </p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <ul>
                  <li><Link href="/features">Features</Link></li>
                  <li><Link href="/security">Security</Link></li>
                </ul>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <ul>
                  <li><Link href="/privacy">Privacy Policy</Link></li>
                  <li><Link href="https://github.com/qamrosh/pocketvault">GitHub</Link></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            © {new Date().getFullYear()} PocketVault - mypocketvault.space. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
