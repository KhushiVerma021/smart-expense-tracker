const express= require('express');
const router= express.Router();

const protect= require('../middleware/auth.middleware');

const { addBudget }= require('../controllers/budget.controller');

router.post('/',protect, addBudget);

module.exports= router;