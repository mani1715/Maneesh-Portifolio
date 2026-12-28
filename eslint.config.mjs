import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**', 'out/**', 'outputs/**', 'dist/**', '.vercel/**',
    'next-env.d.ts', 'scripts/capture-fullpage.mjs',
  ]),
]);
