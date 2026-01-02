import path from 'path';
import { buildConfig } from 'payload';
import { sqliteAdapter } from '@payloadcms/db-sqlite';
import { fileURLToPath } from 'url';

import { Users } from './collections/Users.js';
import { Articles } from './collections/Articles.js';
import { Authors } from './collections/Authors.js';
import { Sections } from './collections/Sections.js';
import { Media } from './collections/Media.js';
import { HomepageConfig } from './globals/HomepageConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.resolve(__dirname, '../durion.db');

/**
 * Main Payload CMS configuration for Durion news platform
 */
export default buildConfig({
  admin: {
    user: 'users',
  },
  collections: [Users, Articles, Authors, Sections, Media],
  globals: [HomepageConfig],
  secret: process.env.PAYLOAD_SECRET || 'secret-key-change-in-production',
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: `file:${dbPath}`,
    },
  }),
  cors: [
    'http://localhost:3000',
    'http://localhost:3001',
    process.env.FRONTEND_URL || 'http://localhost:3001',
  ],
});
