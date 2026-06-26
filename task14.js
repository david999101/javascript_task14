const express = require("express");
const app = express();

const expenseRoutes = require("./expenses/expenses.route");
const factRoutes = require("./facts/facts.routes");

app.use(express.json());

app.use("/expenses", expenseRoutes);
app.use("/", factRoutes);

app.get("/", (req, res) => {
  res.send("<h1>Hello World!<h1>");
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});