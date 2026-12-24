
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.route.js';
import adminRoutes from './routes/admin.route.js';
import wisdomNuggetRoutes from './routes/wisdomNugget.route.js';
import contactRoutes from './routes/contact.routes.js';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.set('trust proxy', 1);

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL,
}));
    
app.use(express.json());
    
app.use('/api/auth', authRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/wisdom-nuggets', wisdomNuggetRoutes);
app.use('/api/contact', contactRoutes);

// Test route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Backend is running successfully',
    });
});

// unknown routes
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found.' });
});

// errors not handled elsewhere
app.use((err, req, res, next) => {
    console.error(err.message);

    const status = err.status || 500;

    res.status(status).json({
        success: false,
        message: status < 500 ? 'Bad request.' : 'Something went wrong.',
    });
});

export default app;
