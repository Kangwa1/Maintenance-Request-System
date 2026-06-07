const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
    createReport,
    getMyReports,
    getReportById,
    updateReport,
    deleteReport
} = require('../controllers/reportController');

router.post('/', auth, upload.single('photo'), createReport);
router.get('/my-reports', auth, getMyReports);
router.get('/:id', auth, getReportById);
router.put('/:id', auth, updateReport);
router.delete('/:id', auth, deleteReport);

module.exports = router;
