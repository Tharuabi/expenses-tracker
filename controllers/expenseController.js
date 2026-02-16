const Expense = require("../models/Expenses");
const categorizeExpense = require("../services/aiService");


// ADD EXPENSE WITH AI CATEGORIZATION
exports.addExpense = async (req, res) => {
  try {
    const { title, amount } = req.body;
  


    // Validation
    if (!title || !amount) {
      return res.status(400).json({ message: "Title and amount are required" });
    }

    // Get category from AI
    const category = await categorizeExpense(title);

    // Create new expense
    const newExpense = new Expense({
      title,
      amount,
      category
    });

    const savedExpense = await newExpense.save();

    res.status(201).json(savedExpense);

  } catch (error) {
    console.error("Add Expense Error:", error.message);
    res.status(500).json({ message: "Failed to add expense" });
  }
};


// GET ALL EXPENSES
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.status(200).json(expenses);

  } catch (error) {
    console.error("Get Expenses Error:", error.message);
    res.status(500).json({ message: "Failed to fetch expenses" });
  }
};
// CATEGORY SUMMARY
exports.getCategorySummary = async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: "$amount" }
        }
      }
    ]);

    res.status(200).json(summary);

  } catch (error) {
    console.error("Summary Error:", error.message);
    res.status(500).json({ message: "Failed to generate summary" });
  }
};
// DELETE EXPENSE
exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    await Expense.findByIdAndDelete(id);

    res.status(200).json({ message: "Expense deleted successfully" });

  } catch (error) {
    console.error("Delete Error:", error.message);
    res.status(500).json({ message: "Failed to delete expense" });
  }
};
// UPDATE EXPENSE
exports.updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount } = req.body;

    const updatedExpense = await Expense.findByIdAndUpdate(
      id,
      { title, amount },
      { new: true }
    );

    res.status(200).json(updatedExpense);

  } catch (error) {
    console.error("Update Error:", error.message);
    res.status(500).json({ message: "Failed to update expense" });
  }
};
// MONTHLY SUMMARY
exports.getMonthlySummary = async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        $group: {
          _id: { $month: "$date" },
          total: { $sum: "$amount" }
        }
      },
      {
        $sort: { "_id": 1 }
      }
    ]);

    res.status(200).json(summary);

  } catch (error) {
    console.error("Monthly Summary Error:", error.message);
    res.status(500).json({ message: "Failed to generate monthly summary" });
  }
};

// AI CATEGORIZE ENDPOINT
exports.categorizeExpense = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    // Get AI category
    const category = await categorizeExpense(title);

    res.status(200).json({ category });

  } catch (error) {
    console.error("Categorize Error:", error.message);
    res.status(500).json({ message: "Failed to categorize expense", category: "other" });
  }
};
