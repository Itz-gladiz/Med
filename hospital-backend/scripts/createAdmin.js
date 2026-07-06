const bcrypt = require("bcrypt");
const pool = require("../config/db");

async function createAdmin() {
    try {
        const password = await bcrypt.hash("doc1234@", 10);

        await pool.query(
            `INSERT INTO admins(username,email,password)
             VALUES($1,$2,$3)`,
            [
                "doc",
                "doc@hospital.com",
                password
            ]
        );

        console.log("Admin created successfully");
    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
}

createAdmin();