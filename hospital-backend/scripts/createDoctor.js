// scripts/createDoctor.js
const bcrypt = require("bcrypt");
const pool = require("../config/db");

async function createDoctor() {
  try {
    const password = await bcrypt.hash("doc1234@", 10);

    await pool.query(
      `INSERT INTO doctors (email, password)
       VALUES ($1, $2)`,
      ["doctor@hospital.com", password]
    );

    console.log("Doctor created successfully");
  } catch (err) {
    console.error("Error creating doctor:", err);
  } finally {
    process.exit();
  }
}

createDoctor();
