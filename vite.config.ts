import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// NOTE: No API keys are read from the environment or defined into the
// client bundle. AI features use a key the visitor pastes into the UI,
// kept only in their own browser session (see App.tsx).
export default defineConfig({
  // Relative base so the build works on GitHub Pages under /photo-editor/
  base: './',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
