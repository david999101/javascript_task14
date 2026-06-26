const express = require("express");
const router = express.Router();
const { randomBlocker } = require("./facts.middleware");

const facts = [
  "Node.js was initially written by Ryan Dahl in 2009.",
  "JavaScript was created in just 10 days by Brendan Eich.",
  "The first computer bug was an actual real moth trapped in a relay.",
  "ExpressJS is the most popular minimal framework for Node.js.",
];

router.get("/random-fact", randomBlocker, (req, res) => {
  const randomIndex = Math.floor(Math.random() * facts.length);
  res.json({ fact: facts[randomIndex] });
});

module.exports = router;
