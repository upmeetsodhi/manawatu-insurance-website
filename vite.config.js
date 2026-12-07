import { defineConfig } from 'vite';
export default defineConfig({
  base: process.env.GITHUB_PAGES_PREVIEW === '1' ? '/manawatu-insurance-website/' : '/',
  define: {
    __FORMSPREE_ENDPOINT__: JSON.stringify(process.env.VITE_FORMSPREE_ENDPOINT || ''),
  },
});
