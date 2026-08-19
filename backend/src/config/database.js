const pg = require("pg");
const { DATABASE_URL } = require("../constants");

const pool = new pg.Pool({ connectionString: DATABASE_URL });

module.exports = { pool };
