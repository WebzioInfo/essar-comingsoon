import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Essar - Coming Soon',
  description: 'Building Businesses, Not Just Plants',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}