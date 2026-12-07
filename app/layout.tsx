import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from './theme-provider';

export const metadata: Metadata = {
  title: 'TRIPLE D',
  description: 'Premium creative technology portfolio for TRIPLE D.',
  icons: {
    icon: '/assets/triple_d_logo_transparent.png',
    shortcut: '/assets/triple_d_logo_transparent.png',
    apple: '/assets/triple_d_logo_transparent.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeScript = `
    try {
      const saved = localStorage.getItem('triple-d-theme');
      const theme = saved === 'light' || saved === 'dark'
        ? saved
        : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.dataset.theme = theme;
    } catch (_) {
      document.documentElement.dataset.theme = 'dark';
    }
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
