import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function localApiDevPlugin(): Plugin {
  return {
    name: 'local-api-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/api/github-pinned', async (req, res, next) => {
        if (req.method !== 'GET') {
          next();
          return;
        }
        try {
          const mod = await server.ssrLoadModule('/api/github-pinned.ts');
          const handler = (mod.GET ?? mod.default) as (
            request: Request,
          ) => Promise<Response>;
          const requestUrl = `http://localhost${req.originalUrl || '/api/github-pinned'}`;
          const webResponse = await handler(
            new Request(requestUrl, { method: req.method }),
          );
          res.statusCode = webResponse.status;
          webResponse.headers.forEach((value, key) => {
            res.setHeader(key, value);
          });
          const body = await webResponse.text();
          res.end(body);
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error:
                error instanceof Error
                  ? error.message
                  : 'Local API middleware error',
            }),
          );
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/motion')) {
            return 'vendor-motion';
          }
          if (id.includes('node_modules/lenis')) {
            return 'vendor-scroll';
          }
          if (id.includes('node_modules/lucide-react')) {
            return 'vendor-icons';
          }
          if (id.includes('node_modules/react')) {
            return 'vendor-react';
          }
        },
      },
    },
  },
});
