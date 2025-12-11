// backend/src/config/db.js
const Database = require("better-sqlite3");
const { drizzle } = require("drizzle-orm/better-sqlite3");

const sqlite = new Database("./database.db");        // ton fichier existant
const db = drizzle(sqlite);

console.log("Connected to SQLite via Drizzle ORM.");

module.exports = { db, sqlite };
