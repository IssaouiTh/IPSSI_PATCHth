// backend/src/config/schema.js
const { sqliteTable, integer, text } = require("drizzle-orm/sqlite-core");

// Table USERS
const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  password: text("password").notNull(),
});

// Table COMMENTS
const comments = sqliteTable("comments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  content: text("content").notNull(),
});

module.exports = {
  users,
  comments,
};
