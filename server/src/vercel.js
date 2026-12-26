import 'dotenv/config';
import { app } from './app.js';
import { connectDatabase } from './db.js';
import { projects, services } from '../../shared/content.js';

// Only use the published snapshot on deployments with no database configured.
// A configured database keeps its normal connection and error handling.
if (process.env.MONGODB_URI) {
  await connectDatabase();
} else {
  app.locals.bundled = { projects, services };
}

export default app;
