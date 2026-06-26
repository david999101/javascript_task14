const { readFile, writeFile } = require("../../utils/fs.util");

async function getAllExpenses(page, take) {
  let expenses = await readFile('expenses.json', true) || [];
  
  const MAX_TAKE = 50;
  if (take > MAX_TAKE) take = MAX_TAKE;

  const startIndex = (page - 1) * take;
  const endIndex = startIndex + take;
  
  return expenses.slice(startIndex, endIndex);
}

async function getExpenseById(id) {
  const expenses = await readFile('expenses.json', true) || [];
  return expenses.find((e) => e.id === id);
}

async function createExpense(title, price) {
  const expenses = await readFile('expenses.json', true) || [];
  const lastId = expenses[expenses.length - 1]?.id || 0;

  const newExpense = {
    id: lastId + 1,
    title,
    price: Number(price)
  };

  expenses.push(newExpense);
  await writeFile('expenses.json', expenses);
  return newExpense;
}

async function updateExpense(id, updateData) {
  const expenses = await readFile('expenses.json', true) || [];
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) return null;

  expenses[index] = { ...expenses[index], ...updateData };
  await writeFile('expenses.json', expenses);
  return expenses[index];
}

async function deleteExpense(id) {
  const expenses = await readFile('expenses.json', true) || [];
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) return null;

  const deletedExpense = expenses.splice(index, 1);
  await writeFile('expenses.json', expenses);
  return deletedExpense[0];
}

module.exports = {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense
};