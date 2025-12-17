import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Padauk - Anonymous Secure Messaging',
  description: 'Zero-knowledge protected messaging system for privacy and safety',
  keywords: ['privacy', 'secure messaging', 'zero knowledge', 'anonymous', 'encrypted'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-mesh min-h-screen">
        {children}
      </body>
    </html>
  );
}

