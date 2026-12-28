import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans/standard.css';
import '@fontsource-variable/space-grotesk';
import './globals.css';
import { contact } from '@/lib/portfolio-data';

export const metadata: Metadata = {
  title: `${contact.name} — ${contact.role}`,
  description: 'Maneesh Ettela is a full-stack developer in Guntur, India. Explore five projects including an online store, a client portal and AI-powered event photo search.',
  icons: { icon: '/favicon.svg' }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
