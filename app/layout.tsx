import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/lib/fonts';
import { SITE_URL } from '@/lib/site';

// Shared by both pages. Each page sets its own title, description and social cards.
// Icons and social images are static PNGs in app/ (icon.png, opengraph-image.png, …).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};

export const viewport: Viewport = { themeColor: '#14543C' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
