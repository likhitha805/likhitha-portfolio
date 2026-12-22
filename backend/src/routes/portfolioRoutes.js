const express = require('express');
const { getPortfolioOverview } = require('../controllers/portfolioController');

const router = express.Router();

router.get('/', getPortfolioOverview);

module.exports = router;
