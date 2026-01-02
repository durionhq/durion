import express from 'express';
import payload from 'payload';
import payloadConfig from './payload.config.js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = parseInt(process.env.PORT || '3000', 10);

const start = async () => {
  try {
    // Initialize Payload with Express app and pass the config
    await payload.init({
      config: payloadConfig,
      onInit: async (payloadInstance) => {
        payloadInstance.logger.info(`✨ Payload CMS initialized`);
        payloadInstance.logger.info(`📊 Admin URL: http://localhost:${PORT}/admin`);
      },
    });

    // Redirect root to Payload admin
    app.get('/', (_, res) => {
      res.redirect('/admin');
    });

    // Health check endpoint
    app.get('/health', (_, res) => {
      res.json({ ok: true });
    });

    // REST API routes are automatically created by Payload
    // Available at /api/articles, /api/authors, /api/sections, /api/media

    const server = app.listen(PORT, async () => {
      payload.logger.info(`🚀 Server running on port ${PORT}`);
    });

    return server;
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

start();




