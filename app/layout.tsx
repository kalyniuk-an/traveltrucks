import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header/Header';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-family',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://traveltrucks-virid.vercel.app'),
  title: {
    default: 'TravelTrucks — camper rental',
    template: '%s | TravelTrucks',
  },
  description:
    'TravelTrucks is a camper rental service. Find the perfect campervan for your trip: filter by location, body type, engine and transmission.',
  openGraph: {
    type: 'website',
    siteName: 'TravelTrucks',
    locale: 'en_US',
    url: '/',
    images: [
      {
        url: '/hero.jpg',
        width: 1200,
        height: 630,
        alt: 'TravelTrucks — Campers of your dreams',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <TanStackProvider>
          <Header />
          <main>{children}</main>
          <Toaster position="top-right" />
        </TanStackProvider>
      </body>
    </html>
  );
}
