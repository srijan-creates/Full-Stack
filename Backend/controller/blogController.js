const Blog = require("../model/blogSchema");
const User = require("../model/userSchema");
const { uploadImage } = require("../utils/uploadImage");
async function createBlog(req, res) {
  try {
    const creator = req.user;
    const { title, description, draft } = req.body;
    console.log(title, description, draft);
    const image = req.file;
    console.log("ok", title, description, draft, image);
    const findUser = await User.findById(creator);
    if (!findUser)
      return res
        .status(404)
        .json({ success: false, message: "Users Not found" });
    if (!title || !description)
      return res
        .status(400)
        .json({ success: false, message: "Please fill all fields" });

    //cloudinary setup
    // console.log("url", image.path);
    await uploadImage(image.path);

    const { secure_url, public_id } = await uploadImage(image.path);
    const blog = await Blog.create({ title, description, draft, creator, image: secure_url, imageId: public_id });
    await User.findByIdAndUpdate(creator, { $push: { blogs: blog._id } });
    return res
      .status(201)
      .json({ success: true, message: "Blog create sucessfully", blog });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
}

async function getBlogs(req, res) {
  try {
    const blogs = await Blog.find({ draft: false }).populate({
      path: "creator",
      select: "name",
    });
    return res
      .status(200)
      .json({ success: true, message: "Blog fetched successfully", blogs });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
}
async function getBlogById(req, res) {
  try {
    const id = req.params.id;
    const blogs = await Blog.findById(id).populate({
      path: "creator",
      select: "name",
    });
    if (!blogs)
      return res
        .status(404)
        .json({ success: false, message: "Blog Not found" });
    return res
      .status(200)
      .json({ success: true, message: "Blog fetched successfully", blogs });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Server error", error: error.message });
  }
}
async function updateBlog(req, res) {
  try {
    const creator = req.user;
    const { id } = req.params;
    const { title, description, draft } = req.body;
    const blog = await Blog.findById(id);
    if (!(creator == blog.creator))
      return res.status(403).json({
        success: false,
        message: "You are not authorized for this action",
      });
    const updatedBlog = await Blog.findByIdAndUpdate(
      id,
      { title, description, draft },
      { new: true }
    );
    if (!updatedBlog)
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    return res.status(200).json({
      success: true,
      message: "Blog updated successfully",
      blog: updatedBlog,
    });
  } catch (error) {
    c
  }
}
async function deleteBlog(req, res) {
  try {
    const creator = req.user;
    const { id } = req.params;
    const blog = await Blog.findById(id);
    if (!blog)
      return res
        .status(404)
        .json({ success: false, message: "Blog not found" });
    if (!(creator == blog.creator))
      return res.status(403).json({
        success: false,
        message: "You are not authorized for this action",
      });
    await Blog.findByIdAndDelete(id);
    await User.findByIdAndUpdate(creator, { $pull: { blogs: id } });
    return res
      .status(200)
      .json({ success: true, message: "deleted Sucessfully" });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Please try again",
      error: error.message,
    });
  }
}

async function likeBlog(req, res) {
  try {
    const creator = req.user;
    const { id } = req.params;
    const blog = await Blog.findById(id).populate({
      path: "creator",
      select: "name",
    });
    if (!blog)
      return res.status(404).json({ success: false, message: "Blog not found" });
    if (!blog.likes.includes(creator)) {
      await Blog.findByIdAndUpdate(id, { $push: { likes: creator } });
      return res.status(200).json({ success: true, message: "Blog liked sucessfully" });
    } else {
      await Blog.findByIdAndUpdate(id, { $pull: { likes: creator } });
      return res.status(200).json({ success: true, message: "Blog disliked sucessfully" });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Please try again",
      error: error.message,
    });
  }
}



module.exports = { createBlog, getBlogs, getBlogById, updateBlog, deleteBlog, likeBlog, }