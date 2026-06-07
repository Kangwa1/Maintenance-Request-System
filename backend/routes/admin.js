const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const pool = require('../db');

// Get all reports
router.get('/reports', auth, admin, async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT r.*, u.full_name, u.email 
             FROM reports r 
             JOIN users u ON r.user_id = u.id 
             ORDER BY 
               CASE r.priority 
                 WHEN 'urgent' THEN 1
                 WHEN 'high' THEN 2
                 WHEN 'medium' THEN 3
                 WHEN 'low' THEN 4
               END,
               r.created_at DESC`
        );
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update report status
router.put('/reports/:id/status', auth, admin, async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await pool.query(
            'UPDATE reports SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *',
            [status, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Report not found' });
        }

        res.json(result.rows[0]);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get statistics
router.get('/stats', auth, admin, async (req, res) => {
    try {
        const total = await pool.query('SELECT COUNT(*) FROM reports');
        const pending = await pool.query("SELECT COUNT(*) FROM reports WHERE status = 'pending'");
        const inProgress = await pool.query("SELECT COUNT(*) FROM reports WHERE status = 'in_progress'");
        const completed = await pool.query("SELECT COUNT(*) FROM reports WHERE status = 'completed'");
        const urgent = await pool.query("SELECT COUNT(*) FROM reports WHERE priority = 'urgent' AND status != 'completed'");

        res.json({
            total: parseInt(total.rows[0].count),
            pending: parseInt(pending.rows[0].count),
            inProgress: parseInt(inProgress.rows[0].count),
            completed: parseInt(completed.rows[0].count),
            urgent: parseInt(urgent.rows[0].count)
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
