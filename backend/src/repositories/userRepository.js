// backend/src/repositories/userRepository.js
const { db } = require("../config/db");
const { users } = require("../config/schema");
const { eq } = require("drizzle-orm");

// Insérer un user
async function insertUser(name, hashedPassword) {
  await db.insert(users).values({
    name,
    password: hashedPassword,
  });
}

// Récupérer tous les users (tu peux limiter aux colonnes utiles)
async function getAllUsers() {
  const result = await db
    .select({
      id: users.id,
      name: users.name,
    })
    .from(users);

  return result;
}

// Récupérer un user par ID
async function getUserById(id) {
  const result = await db
    .select({
      id: users.id,
      name: users.name,
      password: users.password,
    })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);

  return result[0] || null;
}

module.exports = {
  insertUser,
  getAllUsers,
  getUserById,
};
