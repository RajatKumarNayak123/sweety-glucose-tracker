
const { Pool, types } = require("pg");

types.setTypeParser(1082, (value) => value);
require("dotenv").config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

pool.on("connect", () => {
  console.log("PostgreSQL connected successfully!");
});

pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL error:", err);
});

pool.connect()
  .then((client) => {
    console.log("Database connection successful!");
    client.release();
  })
  .catch((err) => {
    console.error("POSTGRES CONNECTION ERROR:", err.message);
  });

module.exports = pool;
