import type { Metadata } from 'next';
import './globals.css';
import MinecraftCursor from '@/components/MinecraftCursor';

export const metadata: Metadata = {
  title: 'CodeCraft 2026',
  description: 'Code Fast. Fix Smart. Deploy Bold.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/css/minecraft.css" />
      </head>
      <body className={`font-body antialiased min-h-screen selection:bg-[#5b8731] selection:text-white`}>
        <MinecraftCursor />
        {children}
      </body>
    </html>
  );
}
