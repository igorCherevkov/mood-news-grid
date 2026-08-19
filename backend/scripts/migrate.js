const fs = require("fs");
const path = require("path");
const { pool } = require("../src/config");

const MIGRATIONS_DIR = path.join(__dirname, "../migrations");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const waitForDb = async (retries = 5, delayMs = 2000) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await pool.query("SELECT 1");

      console.log("Database is ready.");

      return;
    } catch (err) {
      console.log(
        `DB not ready yet (attempt ${attempt}/${retries}): ${err.message}`,
      );

      if (attempt === retries) {
        throw err;
      }

      await wait(delayMs);
    }
  }
};

const runMigrations = async () => {
  await waitForDb();

  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((f) => f.endsWith(".sql"))
    .sort();

  for (const file of files) {
    console.log(`Applying ${file}...`);
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), "utf8");
    await pool.query(sql);
  }

  console.log("Done.");
  await pool.end();
};

runMigrations().catch((err) => {
  console.error(err);
  process.exit(1);
});
