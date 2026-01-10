// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from 'react-hot-toast';
import Header from '@/components/Header/Header';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TravelTrucks - Camper Rental Service',
  description:
    'Find and rent the perfect camper for your next adventure. Browse our wide selection of campervans and motorhomes.',
  keywords: 'camper rental, motorhome, caravan, RV rental, travel, camping',
  authors: [{ name: 'TravelTrucks' }],
  icons: {
    icon: '/redcamper.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
