import jwt from 'jsonwebtoken';

export const verifyAdmin = (req, res, next) => {
    try {
        // Primary: Bearer token from Authorization header (used by frontend api.js)
        const authHeader = req.headers.authorization;
        let token;

        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1];
        } else if (req.cookies && req.cookies.admin_jwt) {
            // Fallback: httpOnly cookie (requires cookie-parser middleware in app.js)
            token = req.cookies.admin_jwt;
        }

        if (!token) {
            return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // FIX: Verify the role claim — rejects any JWT that isn't an admin-issued token
        if (!decoded.role || decoded.role !== 'admin') {
            return res.status(403).json({ success: false, message: 'Access denied. Insufficient privileges.' });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ success: false, message: 'Invalid or expired token.' });
    }
};
