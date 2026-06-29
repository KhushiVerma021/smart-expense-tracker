const express= require('express');
const router= express.Router();

const protect= require('../middleware/auth.middleware');

const { getDashboard , getCategorySummary , getMonthlySummary}= require('../controllers/dashboard.controller');

router.get('/', protect, getDashboard);
router.get('/category-summary',protect,getCategorySummary);
router.get('/monthly-summary',protect, getMonthlySummary);


module.exports= router;