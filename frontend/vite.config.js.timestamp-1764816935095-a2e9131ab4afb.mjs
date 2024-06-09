// vite.config.js
import { defineConfig, loadEnv } from "file:///D:/MY%20DOC/DOC/FOLDER/projects/herfati%20v2/herfati/frontend/node_modules/vite/dist/node/index.js";
import react from "file:///D:/MY%20DOC/DOC/FOLDER/projects/herfati%20v2/herfati/frontend/node_modules/@vitejs/plugin-react-swc/index.mjs";
import tailwindcss from "file:///D:/MY%20DOC/DOC/FOLDER/projects/herfati%20v2/herfati/frontend/node_modules/@tailwindcss/vite/dist/index.mjs";
var vite_config_default = defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      proxy: {
        // Use the loaded environment variable here
        "/api": {
          // It's better practice to proxy a specific path like /api
          target: env.VITE_BACKEND_URL,
          changeOrigin: true,
          // Important for virtual hosts
          secure: false
        }
      }
    },
    plugins: [react(), tailwindcss()],
    optimizeDeps: {
      esbuildOptions: {
        loader: {
          ".js": "jsx"
        }
      }
    }
  };
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxNWSBET0NcXFxcRE9DXFxcXEZPTERFUlxcXFxwcm9qZWN0c1xcXFxoZXJmYXRpIHYyXFxcXGhlcmZhdGlcXFxcZnJvbnRlbmRcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkQ6XFxcXE1ZIERPQ1xcXFxET0NcXFxcRk9MREVSXFxcXHByb2plY3RzXFxcXGhlcmZhdGkgdjJcXFxcaGVyZmF0aVxcXFxmcm9udGVuZFxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vRDovTVklMjBET0MvRE9DL0ZPTERFUi9wcm9qZWN0cy9oZXJmYXRpJTIwdjIvaGVyZmF0aS9mcm9udGVuZC92aXRlLmNvbmZpZy5qc1wiO2ltcG9ydCB7IGRlZmluZUNvbmZpZywgbG9hZEVudiB9IGZyb20gJ3ZpdGUnO1xuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0LXN3Yyc7XG5pbXBvcnQgdGFpbHdpbmRjc3MgZnJvbSAnQHRhaWx3aW5kY3NzL3ZpdGUnO1xuXG4vLyBodHRwczovL3ZpdGVqcy5kZXYvY29uZmlnL1xuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKCh7IG1vZGUgfSkgPT4ge1xuICAvLyBMb2FkIGVudiBmaWxlIGJhc2VkIG9uIGBtb2RlYCBpbiB0aGUgY3VycmVudCB3b3JraW5nIGRpcmVjdG9yeS5cbiAgLy8gVGhlIHRoaXJkIHBhcmFtZXRlciAnJyBtYWtlcyBpdCBsb2FkIGFsbCB2YXJpYWJsZXMgcmVnYXJkbGVzcyBvZiB0aGUgYFZJVEVfYCBwcmVmaXguXG4gIGNvbnN0IGVudiA9IGxvYWRFbnYobW9kZSwgcHJvY2Vzcy5jd2QoKSwgJycpO1xuXG4gIHJldHVybiB7XG4gICAgc2VydmVyOiB7XG4gICAgICBwcm94eToge1xuICAgICAgICAvLyBVc2UgdGhlIGxvYWRlZCBlbnZpcm9ubWVudCB2YXJpYWJsZSBoZXJlXG4gICAgICAgICcvYXBpJzogeyAvLyBJdCdzIGJldHRlciBwcmFjdGljZSB0byBwcm94eSBhIHNwZWNpZmljIHBhdGggbGlrZSAvYXBpXG4gICAgICAgICAgdGFyZ2V0OiBlbnYuVklURV9CQUNLRU5EX1VSTCxcbiAgICAgICAgICBjaGFuZ2VPcmlnaW46IHRydWUsIC8vIEltcG9ydGFudCBmb3IgdmlydHVhbCBob3N0c1xuICAgICAgICAgIHNlY3VyZTogZmFsc2UsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIH0sXG4gICAgcGx1Z2luczogW3JlYWN0KCksIHRhaWx3aW5kY3NzKCldLFxuICAgIG9wdGltaXplRGVwczoge1xuICAgICAgZXNidWlsZE9wdGlvbnM6IHtcbiAgICAgICAgbG9hZGVyOiB7XG4gICAgICAgICAgJy5qcyc6ICdqc3gnLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICB9LFxuICB9O1xufSk7Il0sCiAgIm1hcHBpbmdzIjogIjtBQUFpWCxTQUFTLGNBQWMsZUFBZTtBQUN2WixPQUFPLFdBQVc7QUFDbEIsT0FBTyxpQkFBaUI7QUFHeEIsSUFBTyxzQkFBUSxhQUFhLENBQUMsRUFBRSxLQUFLLE1BQU07QUFHeEMsUUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksR0FBRyxFQUFFO0FBRTNDLFNBQU87QUFBQSxJQUNMLFFBQVE7QUFBQSxNQUNOLE9BQU87QUFBQTtBQUFBLFFBRUwsUUFBUTtBQUFBO0FBQUEsVUFDTixRQUFRLElBQUk7QUFBQSxVQUNaLGNBQWM7QUFBQTtBQUFBLFVBQ2QsUUFBUTtBQUFBLFFBQ1Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0EsU0FBUyxDQUFDLE1BQU0sR0FBRyxZQUFZLENBQUM7QUFBQSxJQUNoQyxjQUFjO0FBQUEsTUFDWixnQkFBZ0I7QUFBQSxRQUNkLFFBQVE7QUFBQSxVQUNOLE9BQU87QUFBQSxRQUNUO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
