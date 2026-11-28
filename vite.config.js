import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from https://zacharyjohn1.github.io/ReactPortfolio/
export default defineConfig({
  base: '/ReactPortfolio/',
  plugins: [react()],
});
