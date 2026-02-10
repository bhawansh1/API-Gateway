const ROUTES = [
    {
        url: '/users',
        auth: false,
        creditCheck: false,
        rateLimit: {
            windowMs: 15 * 60 * 1000,
            max: 100
        },
        proxy: {
            target: "http://localhost:3001",
            changeOrigin: true,
            pathRewrite: {
                [`^/gateway/users`]: '',
            },
        }
    },
    {
        url: '/products',
        auth: false,
        creditCheck: false,
        rateLimit: {
            windowMs: 15 * 60 * 1000,
            max: 200
        },
        proxy: {
            target: "http://localhost:3002",
            changeOrigin: true,
            pathRewrite: {
                [`^/gateway/products`]: '',
            },
        }
    },
    {
        url: '/orders',
        auth: true, // Requires JWT
        creditCheck: true, // Example specific check
        rateLimit: {
            windowMs: 15 * 60 * 1000,
            max: 50
        },
        proxy: {
            target: "http://localhost:3003",
            changeOrigin: true,
            pathRewrite: {
                [`^/gateway/orders`]: '',
            },
        }
    }
]

exports.ROUTES = ROUTES;
