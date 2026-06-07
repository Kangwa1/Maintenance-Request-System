const adminOnly = (req, res, next) => {
    if (req.user.role !== 'maintenance') {
        return res.status(403).json({ error: 'Access denied. Maintenance team only.' });
    }
    next();
};

module.exports = adminOnly;
