import type { Metadata } from "next";
import { Kufam } from "next/font/google";
import "./globals.css";

/**
 * Root Layout – PyraFlow Website
 * Loads Asimovian (Latin) via CSS import, Kufam (Arabic) via next/font.
 * ThemeProvider & LanguageProvider are client-side and wrapped in page.tsx.
 */

const kufam = Kufam({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-kufam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PyraFlow – Software House",
  description:
    "PyraFlow is a next-generation software house delivering cutting-edge web, mobile, and AI solutions.",
  keywords: ["PyraFlow", "software house", "web development", "AI", "mobile apps"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inline script to prevent theme/language flash before React hydrates
  const initScript = `
    (function() {
      try {
        var t = localStorage.getItem('pyraflow-theme');
        if (t === 'light') { document.documentElement.classList.remove('dark'); }
        else { document.documentElement.classList.add('dark'); }
        var l = localStorage.getItem('pyraflow-lang');
        if (l === 'ar') {
          document.documentElement.dir = 'rtl';
          document.documentElement.lang = 'ar';
          document.documentElement.classList.add('font-arabic');
          document.documentElement.classList.remove('font-sans');
        } else {
          document.documentElement.dir = 'ltr';
          document.documentElement.lang = 'en';
          document.documentElement.classList.add('font-sans');
          document.documentElement.classList.remove('font-arabic');
        }
      } catch(e) {}
    })();
  `;

  return (
    <html lang="en" className={`${kufam.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
