const commentRepo = require("../repositories/commentRepository");

async function addComment(content) {
  if (!content) throw new Error("Le champ content est requis");
  return await commentRepo.insertComment(content);
}

async function listComments() {
  return await commentRepo.getComments();
}

module.exports = {
  addComment,
  listComments
};
