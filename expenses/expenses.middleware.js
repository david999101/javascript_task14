
function validateDeleteSecret(req, res, next) {
  const secret = req.headers['secret'];
  if (!secret || secret !== 'random123') {
    return res.status(401).json({ message: "unauthorized. secret code is missing or incorrect." });
  }
  next();  
}

function validateCreateExpense(req, res, next) {
  const { title, price } = req.body;
  if (!title || price === undefined || isNaN(Number(price)) || Number(price) <= 0) {
    return res.status(400).json({ error: "bad request. 'title' and a positive 'price' are required." });
  }
  next();
}

module.exports = {
  validateDeleteSecret,
  validateCreateExpense
};