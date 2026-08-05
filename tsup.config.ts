import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: false, // Disable DTS generation in tsup
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: process.env.NODE_ENV === 'production',
  treeshake: true,
  external: ['express', 'chalk', 'dotenv'],
  platform: 'node',
  target: 'node18',
  shims: true,
  outDir: './dist',
});