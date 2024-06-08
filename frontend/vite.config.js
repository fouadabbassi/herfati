import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react-swc';

// ملاحظة: قمنا بإزالة import tailwindcss لأنه غير مدعوم في v3 داخل vite.config.js

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      host: '127.0.0.1', // هذا يجبره على استخدام IP
      port: 3000,
      proxy: {
        '/api': { 
          target: env.VITE_BACKEND_URL,
          changeOrigin: true,
          secure: false,
        },
        '/sanctum': {
          target: env.VITE_BACKEND_URL,
          changeOrigin: true,
          secure: false,
        },
      },
    },
    plugins: [react()],
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
    },
  };
});