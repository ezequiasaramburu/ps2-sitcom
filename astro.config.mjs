import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.ps2.wtf', // used for hreflang and og:image URLs
  output: 'static', // pages are static unless they set `prerender = false`
  adapter: vercel({ includeFiles: ['./private/cast.jpg', './private/sheet.jpg', './private/set-office.jpg', './private/set-kitchen.jpg', './private/ps2-sitcom-skill.zip', './private/ps2-sitcom-prompt-library.md'] }),
  markdown: { syntaxHighlight: false },
  vite: { optimizeDeps: { exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'] } }, // ffmpeg.wasm spawns its own worker; pre-bundling breaks it in dev
  env: {
    schema: {
      SITE_URL: envField.string({ context: 'server', access: 'public', url: true }),
      STRIPE_SECRET_KEY: envField.string({ context: 'server', access: 'secret' }),
      STRIPE_PRICE_ID: envField.string({ context: 'server', access: 'secret', startsWith: 'price_' }), // the price id, not the product id (prod_)
      ACCESS_SECRET: envField.string({ context: 'server', access: 'secret', min: 32 }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }), // without it, the email restore form is hidden
      EMAIL_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
