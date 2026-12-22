const express = require('express');
const { getDashboardAnalytics } = require('../controllers/analyticsController');
const { protectAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', protectAdmin, getDashboardAnalytics);

module.exports = router;
