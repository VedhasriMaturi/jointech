import { Router } from 'express';
import { processChatMessage, getChatHistory } from '../controllers/chat.controller.js';
import { authMiddleware } from '../middleware/auth.middleware.js';

const router = Router();

// Allow chat execution (authenticated or guest token)
router.post('/', authMiddleware, processChatMessage);
router.get('/history/:sessionId', authMiddleware, getChatHistory);

export default router;
