const jwt = require('jsonwebtoken');
const SECRET_KEY = 'supersecretkey'; // Matching User Service

const checkAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ message: 'Missing Authorization Header' });

    const token = authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'Invalid Token Format' });

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.status(403).json({ message: 'Invalid Token' });
        req.user = user;
        // Forward user info to microservices
        req.headers['x-user-id'] = user.id;
        req.headers['x-user-role'] = user.role;
        next();
    });
};

module.exports = checkAuth;
