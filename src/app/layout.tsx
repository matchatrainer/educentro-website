import type { Metadata } from 'next';
import '@fontsource/montserrat/300.css';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'EduCentro — Unified Learning & Cohort Workspace (Prototype)',
  description:
    'Non-indexed EduCentro educational platform prototype showcasing structured curriculum workflows, cohort labs, and progress rubrics.',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/apple-touch-icon_512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  openGraph: {
    title: 'EduCentro — Unified Learning & Cohort Workspace (Prototype)',
    description: 'EduCentro educational platform reference prototype.',
    type: 'website',
    images: [
      {
        url: '/brand/EduCentro_Open_Graph_share_1200x630_light.png',
        width: 1200,
        height: 630,
        alt: 'EduCentro',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
