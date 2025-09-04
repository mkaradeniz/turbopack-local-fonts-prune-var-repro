This is a [Next.js](https://nextjs.org/) template to use when reporting a [bug in the Next.js repository](https://github.com/vercel/next.js/issues) with the `app/` directory.

## turbopack-local-fonts-prune-var-repro

This is a reproduction repository to reproduce problems with `turbopack`, `next/font`, and [`postcss-prune-var`](https://github.com/tomasklaen/postcss-prune-var). Related issue: https://github.com/vercel/next.js/issues/83433

### Description

If we have a local font and want to set a css custom property for it, we would configure like this:

```tsx
// `layout.tsx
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
  return (
    <html className={`${PermanentMarker.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
```

```css
/* globals.css */
/* [...] */
@theme {
  /* [...] */
  --font-sans: var(--font-permanent-marker);
}
```

```js
// postcss.config.mjs
const config = {
  plugins: ['@tailwindcss/postcss', 'postcss-prune-var'],
};

export default config;
```

If we now have `turbopack` enabled and `postcss-prune-var` installed and configured, `PermanentMarker.variable` is `undefined`. If we either disable `turbopack` or `postcss-prune-var` it does work.

#### Workaround

A possible workaround is to put the font configuration in its own folder, e.g. `src/app/fonts/fonts.ts` and then configure `postcss-prune-vars` to skip this folder:

```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
    'postcss-prune-var': { skip: ['src/app/fonts/**'] },
  },
};

export default config;
```
