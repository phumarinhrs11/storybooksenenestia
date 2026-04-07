import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = typeof __dirname !== 'undefined'
  ? __dirname
  : path.dirname(fileURLToPath(import.meta.url));

/**
 * Vite Library Build Config
 *
 * ใช้สำหรับ build เป็น npm package:
 *   node /usr/local/bin/npm run build:lib
 *
 * Output:
 *   dist/senestia-ui.es.js   ← ESModule (สำหรับ bundler ทั่วไป)
 *   dist/senestia-ui.umd.js  ← UMD (สำหรับ CDN / legacy)
 *   dist/index.d.ts          ← TypeScript declarations
 */
export default defineConfig({
  plugins: [react()],

  build: {
    lib: {
      // Entry point — export ทุก component และ token จากที่นี่
      entry: path.resolve(dirname, 'src/index.ts'),
      name: 'SenestiaUI',
      fileName: (format) => `senestia-ui.${format}.js`,
    },

    rollupOptions: {
      // react และ lucide-react เป็น peerDependencies
      // ไม่ bundle เข้าไปใน lib (ลด bundle size)
      external: ['react', 'react-dom', 'react/jsx-runtime', 'lucide-react'],

      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'lucide-react': 'LucideReact',
        },
      },
    },

    // สร้าง .d.ts declarations ด้วย (ต้องใช้ vite-plugin-dts หรือ tsc --emitDeclarationOnly)
    sourcemap: true,
    emptyOutDir: true,
  },
});
