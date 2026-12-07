import { defineConfig } from 'vite';
export default defineConfig({
  base: process.env.GITHUB_PAGES_PREVIEW === '1' ? '/manawatu-insurance-website/' : '/',
  define: {
    __MICROSOFT_FORM_URL__: JSON.stringify(process.env.VITE_MICROSOFT_FORM_URL || ''),
  },
});
