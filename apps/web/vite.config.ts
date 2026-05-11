import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  plugins: [react() as any],
  resolve: {
    alias: {
      '@gymflow/shared': resolve(__dirname, '../../packages/shared/src'),
      'react-dom/test-utils': resolve(__dirname, 'node_modules/react-dom/test-utils.js'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['@testing-library/jest-dom'],
    globals: true,
    server: {
      deps: {
        inline: ['@testing-library/react'],
      },
    },
  },
});
