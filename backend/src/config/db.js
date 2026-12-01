
const { Pool, types } = require("pg");

require("dotenv").config();

types.setTypeParser(1082, (value) => value);

const isProduction = process.env.NODE_ENV === "production";

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: isProduction
        ? { rejectUnauthorized: false }
        : undefined,
    })
  : new Pool({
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
