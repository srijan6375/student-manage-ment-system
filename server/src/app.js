import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';

import connectDb from './config/db.js';
import authRoutes from './routes/auth.routes.js';
import teacherRoutes from './routes/teacher.routes.js';
import studentRoutes from './routes/student.routes.js';
import adminRoutes from './routes/admin.routes.js';
// import uploadRoutes from './routes/upload.routes.js';

const app = express();

// Reuse one connection attempt across warm invocations of this function.
// A rejected attempt is cleared so a later invocation can retry.
let dbConnectionPromise;

async function ensureDbConnected() {
    if (mongoose.connection.readyState === 1) return;

    if (!dbConnectionPromise) {
        dbConnectionPromise = connectDb().catch((error) => {
            dbConnectionPromise = undefined;
            throw error;
        });
    }

    await dbConnectionPromise;

    // Guard against a connectDb implementation that resolves before connection.
    if (mongoose.connection.readyState !== 1) {
        throw new Error('Database connection is not ready.');
    }
}

// Security headers
app.use(helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// CORS: set CORS_ORIGIN to a comma-separated allowlist in production.
const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const corsOptions = {
    origin(origin, callback) {
        // Allow server-to-server / health-check requests without an Origin header.
        if (!origin) return callback(null, true);

        const isLocalhost = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
        const isAllowed =
            process.env.NODE_ENV !== 'production' ||
            allowedOrigins.includes(origin) ||
            isLocalhost;

        if (isAllowed) return callback(null, true);
        return callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));
app.use(cookieParser());

// Health check does not require a successful database connection.
app.get('/',(req,res)=>{
    res.send("Hello Students")
}
app.get('/api/health', (req, res) => {
    const dbState = mongoose.connection.readyState;
    const dbStatusMap = {
        0: 'Disconnected',
        1: 'Connected',
        2: 'Connecting',
        3: 'Disconnecting'
    };

    res.status(200).json({
        status: 'OK',
        appName: 'Aster Institute - Student Management System API',
        timestamp: new Date().toISOString(),
        database: dbStatusMap[dbState] || 'Unknown'
    });
});

// Connect to MongoDB before handling API routes.
// Serverless instances can be reused, so the connection is cached above.
app.use('/api', async (req, res, next) => {
    try {
        await ensureDbConnected();
        next();
    } catch (error) {
        console.error('[Database Connection Error]', error);
        res.status(503).json({
            message: 'Database is temporarily unavailable. Please try again.'
        });
    }
});

// API routes
app.use('/api/auth', authRoutes);

app.use('/api/teacher', teacherRoutes);
app.use('/api/teachers', teacherRoutes); // alias

app.use('/api/student', studentRoutes);
app.use('/api/students', studentRoutes); // alias

app.use('/api/admin', adminRoutes);

// app.use('/api/upload', uploadRoutes);

// Catch-all for undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: `API endpoint '${req.originalUrl}' not found.`
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('[Global Error Handler]', err);

    if (res.headersSent) return next(err);

    res.status(err.status || 500).json({
        message: err.message || 'An unexpected error occurred on the server.',
        error: process.env.NODE_ENV === 'development' ? err : undefined
    });
});

export default app;

