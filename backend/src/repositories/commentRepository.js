// backend/src/repositories/commentRepository.js
const { db } = require("../config/db");
const { comments } = require("../config/schema");
const { desc } = require("drizzle-orm");

// Insérer un commentaire
async function insertComment(content) {
  await db.insert(comments).values({ content });
}

// Récupérer tous les commentaires (du plus récent au plus ancien)
async function getAllComments() {
  const result = await db
    .select({
      id: comments.id,
      content: comments.content,
    })
    .from(comments)
    .orderBy(desc(comments.id));

  return result;
}

module.exports = {
  insertComment,
  getAllComments,
};
