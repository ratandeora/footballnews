import type { Metadata, Viewport } from 'next';
import { Poppins } from 'next/font/google';
import Script from 'next/script';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SITE_NAME } from '@/lib/brand';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-poppins', display: 'swap' });

export const metadata: Metadata = {
  title: { default: `${SITE_NAME} | Football news, live scores and stats`, template: `%s | ${SITE_NAME}` },
  description: 'Football-only news, live scores, league tables, match centres and player stats.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Applies the saved theme before first paint so there is no light/dark flash.
const themeScript = "try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" className={poppins.variable} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <div className="demo-note">
          <b>Design prototype.</b> All teams, scores, players and stats on this site are demo data, not real results.
        </div>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
