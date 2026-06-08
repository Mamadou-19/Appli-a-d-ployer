import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

export const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
<<<<<<< HEAD
=======
  port: process.env.DB_PORT,
>>>>>>> cd2bca0931aa240281643c69ecc9462c0073ef52
});

db.connect((err) => {
  if (err) {
    console.error("❌ Erreur de connexion à la base :", err.message);
  } else {
    console.log("✅ Connecté à MySQL !");
  }
});
