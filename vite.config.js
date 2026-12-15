import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Lightweight internal API mock plugin for service animation asset management & local contact dev testing
function serviceAssetsApiPlugin() {
  return {
    name: 'service-assets-api',
    configureServer(server) {
      const localEnv = loadEnv('', process.cwd(), '');
      Object.assign(process.env, localEnv);

      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/service-assets') {
          try {
            const manifestPath = path.resolve(__dirname, 'public/assets/videos/service-assets.json');
            if (fs.existsSync(manifestPath)) {
              const manifestContent = fs.readFileSync(manifestPath, 'utf8');
              res.setHeader('Content-Type', 'application/json');
              res.setHeader('Cache-Control', 'public, max-age=3600');
              res.end(manifestContent);
              return;
            }
          } catch (err) {
            console.error('Error serving /api/service-assets:', err);
          }
        }

        if (req.url === '/api/contact' || req.url === '/api/contact/') {
          try {
            const chunks = [];
            for await (const chunk of req) {
              chunks.push(chunk);
            }
            const rawBody = Buffer.concat(chunks).toString('utf8');
            const { default: contactHandler } = await import('./api/contact.js');
            const mockReq = { method: req.method, body: rawBody };
            const mockRes = {
              statusCode: 200,
              headers: {},
              setHeader(k, v) {
                res.setHeader(k, v);
              },
              status(code) {
                this.statusCode = code;
                res.statusCode = code;
                return this;
              },
              json(payload) {
                res.setHeader('Content-Type', 'application/json; charset=utf-8');
                res.end(JSON.stringify(payload));
                return this;
              },
              end(data) {
                res.end(data);
                return this;
              }
            };
            await contactHandler(mockReq, mockRes);
            return;
          } catch (err) {
            console.error('Local /api/contact dev handler error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify({ success: false, message: 'Local dev /api/contact error.' }));
            return;
          }
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), serviceAssetsApiPlugin()],
  server: {
    port: 5173,
    host: true
  }
});

