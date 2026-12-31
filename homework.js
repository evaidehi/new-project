const express = require("express");
const app = express();
const PORT = 3000;

// Task 1: 
const logger = (req, res, next) => {
  const method = req.method;
  const url = req.originalUrl || req.url;
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${method} ${url}`);
  next();
};


app.use(logger);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});