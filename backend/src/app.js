const express = require("express");
const cors = require("cors");
const { ADMIN_UI_URL } = require("./constants");
const newsRouter = require("./routes/news");

const app = express();

app.use(
  cors({ origin: ADMIN_UI_URL || "http://localhost:5173", credentials: true }),
);
app.use(express.json());

app.use((req, res, next) => {
  const parts = [`[${new Date().toISOString()}]`, req.method, req.path];

  if (Object.keys(req.query).length)
    parts.push(`query=${JSON.stringify(req.query)}`);

  if (Object.keys(req.params).length)
    parts.push(`params=${JSON.stringify(req.params)}`);

  if (req.body && Object.keys(req.body).length)
    parts.push(`body=${JSON.stringify(req.body)}`);

  console.log(parts.join(" "));

  next();
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api", newsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found", code: "ROUTE_NOT_FOUND" });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
