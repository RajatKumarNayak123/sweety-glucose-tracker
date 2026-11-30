
const pool = require("../src/config/db");
const bcrypt = require("bcrypt");

const getDate = (daysAgo = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const seedDatabase = async () => {
  try {
    const name = "Demo User";
    const email = "demo@sweety.com";
    const password = "demo123";

    const hashedPassword = await bcrypt.hash(password, 10);

    const userResult = await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       ON CONFLICT (email)
       DO UPDATE SET
         name = EXCLUDED.name,
         password_hash = EXCLUDED.password_hash
       RETURNING id`,
      [name, email, hashedPassword]
    );

    const userId = userResult.rows[0].id;

    const readings = [
      [getDate(1), "Morning", 110],
      [getDate(1), "After breakfast", 145],
      [getDate(0), "Morning", 120],
      [getDate(0), "After breakfast", 150],
    ];

    for (const [date, slot, value] of readings) {
      await pool.query(
        `INSERT INTO glucose_readings
         (user_id, reading_date, time_slot, glucose_value)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (user_id, reading_date, time_slot)
         DO UPDATE SET glucose_value = EXCLUDED.glucose_value`,
        [userId, date, slot, value]
      );
    }

    console.log("Demo data inserted successfully!");
    console.log("Email:", email);
    console.log("Password:", password);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

seedDatabase();
