import type { Metadata, Viewport } from 'next';
import { Caveat, Cormorant_Garamond, Dancing_Script } from 'next/font/google';
import './globals.css';

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-script',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-handwriting',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Happy Anniversary · Estd. 2023',
  description: 'A private anniversary letter and keepsake diary for Khepi.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#2A1D17',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dancingScript.variable} ${caveat.variable} ${cormorant.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-[100svh] bg-desk text-ink antialiased selection:bg-wax/20 selection:text-ink"
      >
        {children}
      </body>
    </html>
  );
}
