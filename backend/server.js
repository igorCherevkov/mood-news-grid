require("dotenv").config();

const dns = require("dns");
dns.setDefaultResultOrder("ipv4first");

const app = require("./src/app");
const { pool } = require("./src/config");
const { PORT, ADMIN_UI_URL } = require("./src/constants");
const fetchAndStoreNews = require("./src/services/rssFetcher");

const startServer = async () => {
  try {
    const { rows } = await pool.query("SELECT COUNT(*)::int AS c FROM news");

    if (rows[0].c < 10) {
      console.log("В базе меньше 10 новостей, подгружаем новые");

      const result = await fetchAndStoreNews();

      console.log(`Загружено ${result.count} новостей из ${result.source}`);
    }

    app.listen(PORT, () => {
      console.log("");
      console.log("Mood News Grid");
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log(`Server running on port ${PORT}`);
      console.log(`Frontend URL: ${ADMIN_UI_URL}`);
    });
  } catch (error) {
    console.error(`Failed to start server: `, error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\nShutting down gracefully...");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\nShutting down gracefully...");
  process.exit(0);
});

startServer();
