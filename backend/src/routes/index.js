const express = require("express");

// On respecte EXACTEMENT les noms des fichiers
const userController = require("../controllers/userController");
const commentController = require("../controllers/commentController");

const router = express.Router();

// --------- Routes USERS ----------
router.get("/populate", userController.populate);      // GET /populate
router.get("/users", userController.listUsers);        // GET /users
router.post("/user", userController.getUser);          // POST /user { id }

// --------- Routes COMMENTS ----------
router.post("/comment", commentController.addComment);   // POST /comment { content }
router.get("/comments", commentController.getComments);  // GET /comments

module.exports = router;
