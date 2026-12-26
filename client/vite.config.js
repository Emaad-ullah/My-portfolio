import { get } from 'node:http';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { projects, services } from '../shared/content.js';

const api = 'http://127.0.0.1:4000';

// Vite only. Use the same defaults as the client when working without Express.
// A running server always owns its response, including validation and DB errors.
function localContent(server) {
  server.middlewares.use((req, res, next) => {
    const route = req.url.match(/^\/api\/(projects|services)$/);
    if (!route || req.method !== 'GET') return next();
    const request = get(api + req.url, (response) => {
      res.writeHead(response.statusCode, response.headers);
      response.pipe(res);
    });
    request.on('error', (error) => {
      if (error.code !== 'ECONNREFUSED') return next(error);
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('X-Portfolio-Source', 'bundled');
      res.end(JSON.stringify({ data: route[1] === 'projects' ? projects : services }));
    });
    res.on('close', () => request.destroy());
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-local-content',
      configureServer: localContent,
      configurePreviewServer: localContent,
    },
  ],
  server: { proxy: { '/api': api } },
});
