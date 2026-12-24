// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Astro 7 defaults compressHTML to 'jsx' (strips more whitespace).
  // Keep the Astro 6 HTML-aware compression so the landing page markup stays the same.
  compressHTML: true,
});
