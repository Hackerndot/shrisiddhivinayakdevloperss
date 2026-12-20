import jwt from 'jsonwebtoken';

const TOKEN_EXPIRY_SECONDS = 8 * 60 * 60; // 8 hours

const generateTokenAndSetCookie = (userId, res) => {
    // Include a role claim so middleware can verify this is genuinely an admin token
    const admin_jwt = jwt.sign(
        { userId, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: TOKEN_EXPIRY_SECONDS }
    );

    const isProduction = process.env.NODE_ENV === 'production';

    res.cookie('admin_jwt', admin_jwt, {
        maxAge: TOKEN_EXPIRY_SECONDS * 1000,
        httpOnly: true,          // FIX: JS cannot read this cookie — blocks XSS token theft
        sameSite: 'Strict',      // FIX: blocks CSRF attacks via cookie
        secure: isProduction,    // FIX: HTTPS-only in production
        path: '/',
    });
    return admin_jwt;
};

export default generateTokenAndSetCookie;