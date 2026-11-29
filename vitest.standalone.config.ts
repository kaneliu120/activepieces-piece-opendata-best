import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['packages/pieces/community/opendata-best/test/**/*.test.ts'],
  },
});
