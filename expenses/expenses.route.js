const express = require("express");
const router = express.Router();
const expenseService = require("./expenses.service");
const {
  validateCreateExpense,
  validateDeleteSecret,
} = require("./expenses.middleware");

router.get("/", async (req, res) => {
  try {
    let page = Number(req.query.page) || 1;
    let take = Number(req.query.take) || 30;

    if (page < 1 || take < 1 || isNaN(page) || isNaN(take)) {
      return res
        .status(400)
        .json({ error: "Page and take must be positive numbers." });
    }

    const data = await expenseService.getAllExpenses(page, take);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID format" });

    const expense = await expenseService.getExpenseById(id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/", validateCreateExpense, async (req, res) => {
  try {
    const { title, price } = req.body;
    const newExpense = await expenseService.createExpense(title, price);
    res.status(201).json({ success: true, data: newExpense });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID format" });

    const updateData = {};
    if (req.body.title) updateData.title = req.body.title;
    if (req.body.price !== undefined) {
      if (isNaN(Number(req.body.price)))
        return res.status(400).json({ error: "Price must be a number" });
      updateData.price = Number(req.body.price);
    }

    const updated = await expenseService.updateExpense(id, updateData);
    if (!updated) return res.status(404).json({ message: "Expense not found" });

    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/:id", validateDeleteSecret, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid ID format" });

    const deleted = await expenseService.deleteExpense(id);
    if (!deleted) return res.status(404).json({ message: "Expense not found" });

    res.json({ message: "Expense deleted successfully", data: deleted });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
