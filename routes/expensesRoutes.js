const express = require('express');
const router = express.Router();
const { addExpense, getExpenses, getCategorySummary, deleteExpense, updateExpense, getMonthlySummary, categorizeExpense } = require("../controllers/expenseController");

router.post("/", addExpense);
router.get("/", getExpenses);
router.post("/categorize", categorizeExpense);
router.get("/summary", getCategorySummary);
router.delete("/:id", deleteExpense);
router.put("/:id", updateExpense);
router.get("/monthly-summary", getMonthlySummary);

module.exports = router;