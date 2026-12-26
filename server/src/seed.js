import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './db.js';
import { Project, Service } from './models/content.js';
import { projects, services } from '../../shared/content.js';
try {
  await connectDatabase();
  for (const [Model, items] of [
    [Project, projects],
    [Service, services],
  ]) {
    for (const item of items) {
      await new Model(item).validate();
      await Model.findOneAndUpdate({ slug: item.slug }, item, {
        upsert: true,
        runValidators: true,
      });
    }
    console.log(`Seeded ${items.length} ${Model.modelName} records`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
