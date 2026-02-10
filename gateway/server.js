const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const { ROUTES } = require('./config/routes');
const checkAuth = require('./middlewares/auth');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'supersecretkey'; // Matching User Service

// 1. Logging
app.use(morgan('combined'));

// 2. Security
app.use(helmet());
app.use(cors());

// Health Check
app.get('/health', (req, res) => res.send('API Gateway Running'));

// 3. Auth Middleware
// Imported from ./middlewares/auth.js

// 4. Setup Routes
ROUTES.forEach(route => {
    // Rate Limiting per route
    if (route.rateLimit) {
        app.use(route.url, rateLimit(route.rateLimit));
    }

    // Auth Middleware
    if (route.auth) {
        app.use(route.url, checkAuth);
    }

    // Proxy
    app.use(route.url, createProxyMiddleware(route.proxy));
});

app.listen(PORT, () => {
    console.log(`API Gateway started on http://localhost:${PORT}`);
});
