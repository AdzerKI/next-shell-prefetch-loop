import type { ReactNode } from 'react';
import Link from 'next/link';
import { locale } from 'next/root-params';
import { Refresh } from './refresh';

export function generateStaticParams() {
  return [{ locale: 'en' }];
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={await locale()}>
      <body>
        <nav>
          <Link href="/en">Home</Link> <Link href="/en/account">Account</Link> <Refresh />
        </nav>
        {children}
      </body>
    </html>
  );
}
