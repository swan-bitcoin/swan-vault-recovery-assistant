// import "src/utils/dotenv/config";
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          mockReset: true,
          include: ['src/**/*.test.ts'],
        },
      },
      {
        test: {
          pool: 'threads',
          // Vitest 4 replaces poolOptions.threads.singleThread with these two options.
          maxWorkers: 1,
          isolate: false,
          name: 'scenario',
          include: ['**/test/*.test.ts'],
          setupFiles: ['./test/setup.scenario.ts'],
        },
      },
    ],
  },
})
