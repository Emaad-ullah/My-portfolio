import 'dotenv/config';
import mongoose from 'mongoose';
import { app } from './app.js';
import { connectDatabase } from './db.js';
try {
  await connectDatabase();
  const server = app.listen(Number(process.env.PORT) || 4000, () =>
    console.log(`Portfolio API listening on http://localhost:${process.env.PORT || 4000}`),
  );
  async function shutdown() {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  }
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
} catch (error) {
  console.error(`API startup failed: ${error.message}`);
  process.exit(1);
}
