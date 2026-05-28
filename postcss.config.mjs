// PostCSS configuration for Tailwind CSS v4 + Next.js
// Using .mjs extension so Node.js treats this as explicit ESM
// (avoids webpack CJS/ESM interop issues with postcss.config.js)
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
