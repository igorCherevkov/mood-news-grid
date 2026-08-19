const express = require("express");
const { pool } = require("../config");
const fetchAndStoreNews = require("../services/rssFetcher");
const {
  buildRewrite,
  verifyFacts,
  MOODS,
  ruleBasedRewrite,
} = require("../services/moodService");

const router = express.Router();

router.get("/moods", (req, res) => {
  res.json(
    MOODS.map(({ key, label, em, color }) => ({ key, label, em, color })),
  );
});

router.get("/news", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM news ORDER BY published_at DESC LIMIT 20",
    );

    const mood = req.query.mood;

    if (!mood) return res.json(rows);

    const withRewrite = rows.map((item) => {
      const rewrite = ruleBasedRewrite(item.description, mood);
      const check = verifyFacts(item.description, rewrite.core);
      return { ...item, rewrite, check };
    });

    res.json(withRewrite);
  } catch (err) {
    next(err);
  }
});

router.post("/news/refresh", async (req, res) => {
  try {
    const result = await fetchAndStoreNews();

    res.json(result);
  } catch (err) {
    res.status(502).json({ error: err.message });
  }
});

router.get("/news/:id/rewrite", async (req, res, next) => {
  try {
    const { id } = req.params;

    const mood = req.query.mood || "neutral";

    const { rows } = await pool.query("SELECT * FROM news WHERE id = $1", [id]);
    if (!rows[0]) return res.status(404).json({ error: "not found" });

    const item = rows[0];
    const rewrite = await buildRewrite(item.description, mood);
    const check = verifyFacts(item.description, rewrite.core);

    res.json({ item, mood, rewrite, check });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
