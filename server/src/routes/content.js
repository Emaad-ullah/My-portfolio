import { Router } from 'express';
import { listProjects, listServices } from '../controllers/content.js';
const router = Router();
// Public content is read-only. Changes are validated and upserted by the seed script.
router.get('/projects', listProjects);
router.get('/services', listServices);
export default router;
