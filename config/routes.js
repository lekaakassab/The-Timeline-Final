const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const optionalAuth = require("../middleware/optionalAuth");

const {
  homePage,
  addPost,
  deletePost,
  updatePost,
  addComment,
  deleteComment
} = require("../controller/userController");

const apiRoutes = require("./apiRoutes");

router.use(apiRoutes);

router.get("/", optionalAuth, homePage);

router.post("/posts", auth, addPost);
router.post("/posts/:id/delete", deletePost);
router.post("/posts/:id/update", updatePost);

router.post("/post/add/new-comment/:id", auth, addComment);
router.post("/comments/:id/delete", deleteComment);

module.exports = router;