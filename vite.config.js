import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('react') || id.includes('react-dom')) return 'react';
          if (id.includes('framer-motion')) return 'motion';
          if (id.includes('three')) return 'three';
          if (id.includes('gsap')) return 'animation';
          return 'vendor';
        },
      },
    },
  },
});
