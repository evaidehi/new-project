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
// Task 3: 
const verifyAge = (req, res, next) => {
  const rawAge = req.body?.age;
  const age = typeof rawAge === "number" ? rawAge : Number(rawAge);

  if (rawAge === undefined || rawAge === null || rawAge === "" || Number.isNaN(age)) {
    return res.status(400).json({ message: "Bad Request" });
  }

  if (age < 18) {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
};

// Required Endpoints
app.get("/movies", (req, res) => {
  res.json({ movies: [] });
});

app.post("/book", authenticate, verifyAge, (req, res) => {
  res.status(201).json({ message: "Ticket booked" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});