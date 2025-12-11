const commentService = require("../services/commentService");

async function addComment(req, res) {
  try {
    const { content } = req.body;
    await commentService.addComment(content);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function getComments(req, res) {
  try {
    const comments = await commentService.listComments();
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  addComment,
  getComments
};
