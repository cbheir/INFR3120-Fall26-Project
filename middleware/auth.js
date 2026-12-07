// To protect routes which need authentication
function requireLogin(req, res, next) {
    // To reject requests from users who arent logged in
    if (!req.session || !req.session.userId) {
        return res.status(401).json({
            message: 'Please log in first'
        });
    }
    // To allow authenticated users to proceed to requested route
    next();
}

module.exports = requireLogin;