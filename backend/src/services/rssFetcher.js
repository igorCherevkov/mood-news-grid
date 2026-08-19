const Parser = require("rss-parser");
const { pool } = require("../config");

const parser = new Parser();

const SOURCES = [
  { name: "BBC News", url: "https://feeds.bbci.co.uk/news/rss.xml" },
  { name: "The Guardian World", url: "https://www.theguardian.com/world/rss" },
  { name: "NPR News", url: "https://feeds.npr.org/1001/rss.xml" },
  { name: "Sky News", url: "https://feeds.skynews.com/feeds/rss/home.xml" },
];

const fetchNews = async (source) => {
  const feed = await parser.parseURL(source.url);

  const items = feed.items.slice(0, 15).map((item) => ({
    guid: item.guid || item.link,
    source: source.name,
    title: item.title,
    description: (item.contentSnippet || item.content || item.title || "")
      .replace(/\s+/g, " ")
      .trim(),
    link: item.link,
    published_at: item.isoDate ? new Date(item.isoDate) : new Date(),
  }));

  if (items.length < 10) {
    throw new Error(
      `${source.name}: получено меньше 10 записей, ${items.length}`,
    );
  }

  return items;
};

const fetchSource = async () => {
  const errors = [];

  for (const source of SOURCES) {
    try {
      const items = await fetchNews(source);

      return { source: source.name, items };
    } catch (error) {
      console.log(`Источник недоступен (${source.name}): ${error.message}`);
      errors.push(`Source: ${source.name}, ${error.message}`);
    }
  }

  throw new Error(`Все источники недоступны:\n${errors.join("\n")}`);
};

const storeNews = async (items) => {
  for (const item of items) {
    await pool.query(
      `INSERT INTO news (guid, source, title, description, link, published_at)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (guid) DO UPDATE SET
         title = EXCLUDED.title,
         description = EXCLUDED.description,
         fetched_at = now()`,
      [
        item.guid,
        item.source,
        item.title,
        item.description,
        item.link,
        item.published_at,
      ],
    );
  }
};

const fetchAndStoreNews = async () => {
  const { source, items } = await fetchSource();

  await storeNews(items);

  return { source, count: items.length };
};

module.exports = fetchAndStoreNews;
