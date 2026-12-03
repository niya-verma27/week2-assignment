const jwt = require('jsonwebtoken');

const JWT_SECRET = 'super_secret_jwt_key_2026';

// Middleware to verify JWT token for protected routes
function verifyToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format: "Bearer <token>"

    if (!token) {
        return res.status(401).json({ error: 'Access denied. Please login first.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Attach decoded user info to request
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Invalid or expired session token.' });
    }
}

module.exports = { verifyToken, JWT_SECRET };