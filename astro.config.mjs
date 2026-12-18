// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://lanajo.latech.web.id',
  base: process.env.PAGES_BASE ? `${process.env.PAGES_BASE.replace(/\/$/, '')}/` : undefined,
  integrations: [react(), sitemap()]
});