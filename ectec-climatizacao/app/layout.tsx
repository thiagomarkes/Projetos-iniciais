import type { Metadata } from 'next';
import { Inter, Sora } from 'next/font/google';
import './globals.css';

const body = Inter({ subsets: ['latin'], variable: '--font-body' });
const head = Sora({ subsets: ['latin'], variable: '--font-head' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={`${body.variable} ${head.variable}`}><body>{children}</body></html>;
}
