const Comment = require("../model/commentSchema");
const Blog = require("../model/blogSchema");

async function addCommentBlog(req, res) {
    try {
        const creator = req.user;
        const { id } = req.params;
        const { comment } = req.body;

        if (!comment) {
            return res.status(400).json({ success: false, message: "Please enter a comment" });
        }

        const blog = await Blog.findById(id).populate({
            path: "creator",
            select: "name",
        });

        if (!blog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }
        const createComment = await Comment.create({
            comment,
            blog: id,
            user: creator,
        });

        await Blog.findByIdAndUpdate(id, {
            $push: { comment: createComment._id },
        });
        const updatedBlog = await Blog.findById(id);
        return res.status(201).json({
            success: true,
            message: "Comment added successfully",
            comment: createComment,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        });
    }
}


async function deleteCommentBlog(req, res) {
    try {
        const userId = req.user;
        const { id } = req.params;
        const comment = await Comment.findById(id);
        if (!comment) return res.status(404).json({ success: false, message: "Comment not found" });
        if (comment.user !== userId && comment.blog.creator !== userId) return res.status(403).json({ success: false, message: "You are not authorized!" });
        await Blog.findByIdAndUpdate(comment.blog._id, { $pull: { comments: id } });
        await Comment.findByIdAndDelete(id);
        res.status(201).json({ success: true, message: "Comment deleted successfully" });
    } catch (error) {
        return res.status(500).json({ succces: false, message: "Error deleting comment", error: error.message });
    }
}


async function updateCommentBlog(req, res) {
    try {
        const userId = req.user;
        const { id } = req.params;
        const { comment } = req.body;
        const existingComment = await Comment.findById(id);
        if (!existingComment) return res.status(404).json({ success: false, message: "Comment is not found!" });
        if (existingComment.user != userId) return res.status(404).json({ success: false, message: "You are not authorized to update this comment!" });
        await Comment.findByIdAndUpdate(id, { comment }, { new: true });
        return res.status(200).json({ success: true, message: "Comment updated successfully" });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Please try again", error: error.message })
    }
}

async function likeCommentBlog(req, res) {
    try {
        const userId = req.user;
        const { id } = req.params;
        const comment = await Comment.findById(id);

        if (!comment) {
            return res.status(404).json({ success: false, message: "Comment not found" });
        }

        if (!comment.likes.includes(userId)) {
            await Comment.findByIdAndUpdate(id, { $push: { likes: userId } });
            return res.status(200).json({ success: true, message: "Comment liked successfully" });
        } else {
            await Comment.findByIdAndUpdate(id, { $pull: { likes: userId } });
            return res.status(200).json({ success: true, message: "Comment disliked successfully" });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Please try again",
            error: error.message,
        });
    }
}


module.exports = { addCommentBlog, deleteCommentBlog, updateCommentBlog, likeCommentBlog }


//multer, cloudinary