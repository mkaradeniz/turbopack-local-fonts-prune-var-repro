const config = {
  plugins: [
    '@tailwindcss/postcss',
    // If we disable this, the `PermanentMarker.variable` will be defined and the font will be applied.
    'postcss-prune-var',
  ],
};

export default config;
