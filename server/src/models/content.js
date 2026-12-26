import mongoose from 'mongoose';
import { projectCovers } from '../../../shared/content.js';
const requiredString = { type: String, required: true, trim: true };
const projectSchema = new mongoose.Schema(
  {
    slug: { ...requiredString, unique: true, match: /^[a-z0-9-]+$/ },
    title: { ...requiredString, maxlength: 100 },
    url: {
      ...requiredString,
      validate: {
        validator: (value) => {
          try {
            return new URL(value).protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Project URL must use HTTPS',
      },
    },
    description: { ...requiredString, maxlength: 500 },
    cover: { type: String, enum: projectCovers, required: true },
    label: requiredString,
    order: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);
const serviceSchema = new mongoose.Schema(
  {
    slug: { ...requiredString, unique: true, match: /^[a-z0-9-]+$/ },
    title: { ...requiredString, maxlength: 100 },
    summary: requiredString,
    description: { ...requiredString, maxlength: 1000 },
    tags: {
      type: [String],
      validate: {
        validator: (tags) => tags.length > 0 && tags.length <= 8,
        message: 'Supply 1–8 tags',
      },
    },
    order: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);
export const Project = mongoose.model('Project', projectSchema);
export const Service = mongoose.model('Service', serviceSchema);
