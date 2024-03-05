import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "LinkByte - Modern URL Shortener",
  description:
    "Shorten URLs, track clicks, and analyze link performance with LinkByte. Fast, free, and open-source URL shortener with built-in analytics.",
  keywords: ["url shortener", "link shortener", "analytics", "click tracking"],
  authors: [{ name: "idirdev", url: "https://github.com/idirdev" }],
  openGraph: {
    title: "LinkByte - Modern URL Shortener",
    description:
      "Shorten URLs, track clicks, and analyze link performance with LinkByte.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LinkByte - Modern URL Shortener",
    description:
      "Shorten URLs, track clicks, and analyze link performance with LinkByte.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-surface text-slate-100 antialiased">
        <div className="relative flex min-h-screen flex-col">
          {/* Background gradient effects */}
          <div className="pointer-events-none fixed inset-0 z-0">
            <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-brand-500/10 blur-[120px]" />
            <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-accent-500/8 blur-[150px]" />
            <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-600/5 blur-[100px]" />
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-1 flex-col">
            <Header />
            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="border-t border-surface-400/30 py-8">
              <div className="mx-auto max-w-6xl px-4 text-center">
                <p className="text-sm text-slate-500">
                  Built with Next.js, TypeScript & Tailwind CSS.
                  <span className="mx-2 text-surface-400">|</span>
                  <a
                    href="https://github.com/idirdev/linkbyte"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-400 transition-colors hover:text-brand-300"
                  >
                    Open Source on GitHub
                  </a>
                </p>
              </div>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
