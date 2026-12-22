import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleAssistant } from './server/routes/assistant';
import { handleContact } from './server/routes/contact';

/**
 * Serves the same handlers used by the Vercel functions in /api during local development,
 * so the frontend talks to an identical boundary in dev and production.
 */
function apiDevServer(): Plugin {
  return {
    name: 'gavinch-api-dev-server',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const [key, value] of Object.entries(env)) {
        if (process.env[key] === undefined) process.env[key] = value;
      }

      server.middlewares.use('/api/assistant', (req, res) => {
        void handleAssistant(req, res);
      });
      server.middlewares.use('/api/contact', (req, res) => {
        void handleContact(req, res);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiDevServer()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
});
