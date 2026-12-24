
import express from 'express';
import loginUser from '../controllers/auth/login.controller.js';
import { loginLimiter } from '../middlewares/rateLimit.middleware.js';

const router = express.Router();

// Admin login
router.post('/login', loginLimiter, loginUser);

export default router;
