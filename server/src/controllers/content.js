import mongoose from 'mongoose';
import { Project, Service } from '../models/content.js';
const list = (model, resource) => async (req, res, next) => {
  try {
    if (req.app.locals.bundled) {
      res.set('X-Portfolio-Source', 'bundled');
      return res.json({ data: req.app.locals.bundled[resource] });
    }
    if (mongoose.connection.readyState !== 1)
      return res.status(503).json({ error: 'Content database unavailable' });
    const data = await model.find().sort({ order: 1 }).select('-__v -createdAt -updatedAt').lean();
    res.json({ data });
  } catch (error) {
    next(error);
  }
};
export const listProjects = list(Project, 'projects');
export const listServices = list(Service, 'services');
