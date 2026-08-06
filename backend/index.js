const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./db/db");

const quotesRouter = require("./routes/quotes");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "HealthCoverSim backend is running.",
  });
});

app.use("/api/quotes", quotesRouter);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found.",
  });
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
