const express = require("express");
const app = express();

app.use(express.json());

// Task 1: 
const logger = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl || req.url}`);
  next();
};

app.use(logger);

// Task 2:
const authenticate = (req, res, next) => {
  const apiKey = req.header("x-api-key");

  if (apiKey !== "movie123") {
    return res.status(401).json({ message: "Invalid API Key" });
  }

  next();
};


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});