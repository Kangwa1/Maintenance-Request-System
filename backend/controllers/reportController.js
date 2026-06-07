const pool = require('../db');

const createReport = async (req, res) => {
    try {
        const { title, description, location, category, priority } = req.body;
        const user_id = req.user.id;
        const photo_url = req.file ? `/uploads/${req.file.filename}` : null;

        const result = await pool.query(
            `INSERT INTO reports (user_id, title, description, location, category, priority, photo_url)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING *`,
            [user_id, title, description, location, category, priority || 'medium', photo_url]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const getMyReports = async (req, res) => {
    try {
        const result = await pool.query(
            'SELECT * FROM reports WHERE user_id = $1 ORDER BY created_at DESC',
            [req.user.id]
        );
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const getReportById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `SELECT r.*, u.full_name, u.email 
             FROM reports r 
             JOIN users u ON r.user_id = u.id 
             WHERE r.id = $1`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Report not found' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const updateReport = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, location, category, priority } = req.body;

        const report = await pool.query('SELECT * FROM reports WHERE id = $1', [id]);
        if (report.rows.length === 0) {
            return res.status(404).json({ error: 'Report not found' });
        }
        if (report.rows[0].user_id !== req.user.id && req.user.role !== 'maintenance') {
            return res.status(403).json({ error: 'You can only update your own reports' });
        }

        const result = await pool.query(
            `UPDATE reports 
             SET title = COALESCE($1, title),
                 description = COALESCE($2, description),
                 location = COALESCE($3, location),
                 category = COALESCE($4, category),
                 priority = COALESCE($5, priority),
                 updated_at = NOW()
             WHERE id = $6
             RETURNING *`,
            [title, description, location, category, priority, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const deleteReport = async (req, res) => {
    try {
        const { id } = req.params;

        const report = await pool.query('SELECT * FROM reports WHERE id = $1', [id]);
        if (report.rows.length === 0) {
            return res.status(404).json({ error: 'Report not found' });
        }
        if (report.rows[0].user_id !== req.user.id && req.user.role !== 'maintenance') {
            return res.status(403).json({ error: 'You can only delete your own reports' });
        }

        await pool.query('DELETE FROM reports WHERE id = $1', [id]);
        res.json({ message: 'Report deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createReport, getMyReports, getReportById, updateReport, deleteReport };
