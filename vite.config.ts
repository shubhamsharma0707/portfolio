import { defineConfig, type Plugin, type ViteDevServer, type PreviewServer } from 'vite';
import react from '@vitejs/plugin-react';

function plainRoute(): Plugin {
  const middleware = (server: ViteDevServer | PreviewServer) => {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/plain' || req.url === '/plain/') req.url = '/plain/index.html';
      next();
    });
  };
  return { name: 'plain-route', configureServer: middleware, configurePreviewServer: middleware };
}

function socialImageUrl(): Plugin {
  return {
    name: 'social-image-url',
    transformIndexHtml(html) {
      const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
      return host ? html.replace('content="/social.png"', `content="https://${host}/social.png"`) : html;
    },
  };
}

export default defineConfig({ plugins: [plainRoute(), socialImageUrl(), react()] });
