import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hrishit Yelchuri | Technical Portfolio',
  description: 'Portfolio of Hrishit Yelchuri - Bridging the gap between high-performance engineering, data science, and product vision.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        {/* Google Fonts: Inter, JetBrains Mono, Material Symbols */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-primary/30 selection:text-on-surface" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
