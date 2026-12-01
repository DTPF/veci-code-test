import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    // jsdom doesn't implement dialog.showModal(), happy-dom does
    environment: 'happy-dom',
    setupFiles: './src/test/setup.ts',
  },
});
