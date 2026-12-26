import mongoose from 'mongoose';
import { Project, Service } from '../models/content.js';
const list = (model) => async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1)
      return res.status(503).json({ error: 'Content database unavailable' });
    const data = await model.find().sort({ order: 1 }).select('-__v -createdAt -updatedAt').lean();
    res.json({ data });
  } catch (error) {
    next(error);
  }
};
export const listProjects = list(Project);
export const listServices = list(Service);
