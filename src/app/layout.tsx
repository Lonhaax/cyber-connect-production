import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CyberConnect — Hack the Future',
  description:
    'The decentralised cyber-intelligence network for next-generation operatives. Secure. Anonymous. Unstoppable.',
  metadataBase: new URL('https://cyber-connect.uk'),
  openGraph: {
    title: 'CyberConnect',
    description: 'Secure. Decentralised. Unstoppable.',
    url: 'https://cyber-connect.uk',
    siteName: 'CyberConnect',
    locale: 'en_GB',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
