const express= require('express');
const router= express.Router();

const protect= require("../middleware/auth.middleware");

const { addExpense , getExpense , updateExpense, deleteExpense}= require("../controllers/expense.controller");

router.post("/",protect,addExpense);
router.get("/",protect, getExpense);
router.put("/:id",protect,updateExpense);
router.delete("/:id", protect, deleteExpense);

module.exports= router;