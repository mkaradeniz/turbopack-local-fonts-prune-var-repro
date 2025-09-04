import localFont from 'next/font/local';

export const PermanentMarker = localFont({
  src: [
    {
      path: './PermanentMarker-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-permanent-marker',
});

import './globals.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Will be undefined if `turbopack` is enabled and `postcss-prune-vars` is installed and configured.
  // If either of these are disabled, it will be defined wit the correct classname which sets the css custom property.
  console.log(PermanentMarker.variable);

  return (
    <html className={`${PermanentMarker.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
