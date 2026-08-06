import { Router } from 'express';
import { getAdminAnalytics } from '../controllers/analytics.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

// Route: GET /api/admin/analytics
router.get('/', authMiddleware, getAdminAnalytics);

export default router;
