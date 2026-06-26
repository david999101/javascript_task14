function randomBlocker(req, res, next) {
  const shouldBlock = Math.random() < 0.5;

  if (shouldBlock) {
    return res
      .status(403)
      .json({
        error: "Access Denied. Request randomly blocked by middleware.",
      });
  }

  next();
}

module.exports = { randomBlocker };
