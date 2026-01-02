import '@/styles/globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Durion | Kosovo Independent News',
  description:
    'Independent newsroom focused on Kosovo\'s economy, markets, business, and major national developments.',
  keywords:
    'Kosovo, economy, markets, business, news, independent journalism',
  openGraph: {
    title: 'Durion',
    description: 'Independent Kosovo news platform',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-base">
        <Header sticky={true} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
