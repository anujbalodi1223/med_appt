import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const target = process.env.ASPNETCORE_URLS?.split(';')[0] ?? 'http://localhost:5005';

export default defineConfig({
  plugins: [react()],
  // The production build goes into the server folder, and ASP.NET Core serves it from there.
  build: { outDir: '../StayHealthy.Server/build', emptyOutDir: true },
  server: {
    port: 5173,
    strictPort: true,
    proxy: { '^/api': { target, changeOrigin: true } },
  },
});
