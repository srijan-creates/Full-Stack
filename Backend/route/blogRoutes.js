const express = require("express");
const route = express.Router();
const { createBlog, getBlogs, getBlogById, updateBlog, deleteBlog, likeBlog} = require("../controller/blogController");
const { addCommentBlog, deleteCommentBlog, updateCommentBlog, likeCommentBlog } = require("../controller/commentController");
const verifyUser = require("../middleware/auth");
const upload = require("../utils/multer");

route.post("/blogs", verifyUser, upload.single("image"), createBlog)
route.get("/blogs", getBlogs)
route.get("/blogs/:id", getBlogById)
route.patch("/blogs/:id", verifyUser, updateBlog)
route.delete("/blogs/:id", deleteBlog)
route.post("/blogs/like/:id", verifyUser, likeBlog);
route.post("/blogs/comment/:id", verifyUser, addCommentBlog)
route.delete("/blogs/comment/:id", verifyUser, deleteCommentBlog)
route.patch("/blogs/comment/:id", verifyUser, updateCommentBlog)
route.post("/blogs/comment/like/:id", verifyUser, likeCommentBlog)

module.exports = route;