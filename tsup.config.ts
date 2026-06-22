import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'fs';

export default defineConfig({
  entry: ['src/index.ts'],
  tsconfig: 'tsconfig.lib.json',
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-dom'],
  banner: {
    js: '"use client";',
  },
  onSuccess: async () => {
    mkdirSync('dist/fonts', { recursive: true });
    copyFileSync('public/fonts/CSChatThaiUI.ttf', 'dist/fonts/CSChatThaiUI.ttf');
    copyFileSync('src/index.css', 'dist/index.css');
  },
});
