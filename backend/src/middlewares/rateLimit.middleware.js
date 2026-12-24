
import { rateLimit } from 'express-rate-limit';

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 10,
    skipSuccessfulRequests: true, // only failed logins count
    message: {
        success: false,
        message: 'Too many login attempts. Please try again in 15 minutes.',
    },
});

export const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    limit: 5,
    message: {
        success: false,
        message: 'Too many messages sent. Please try again later.',
    },
});