import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/context/Providers';

export const metadata: Metadata = {
  title: 'Employee Management System',
  description: 'Secure HR employee management dashboard'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
