import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tools/content/test/**/*.test.ts'],
  },
});
