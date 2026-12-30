import { defineConfig } from 'vitest/config';

// Les tests e2e démarrent l'application complète : une base PostgreSQL doit répondre sur DATABASE_URL.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    fileParallelism: false,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    env: {
      NODE_ENV: 'test',
      APP_LOG_LEVEL: 'error',
      DB_NAME: 'msrv-monitoring_test',
      DB_HOST: 'localhost',
      DB_PORT: '5432',
      DB_USERNAME: 'msrv-monitoring',
      DB_PASSWORD: 'msrv-monitoring',
      DATABASE_URL: 'postgresql://msrv-monitoring:msrv-monitoring@localhost:5432/msrv-monitoring_test',
    },
  },
});
