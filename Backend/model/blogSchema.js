const { mongoose } = require("mongoose");

const BlogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String,
    required: true,
  },

  draft: {
    type: Boolean,
    default: false, 
  },

  image: {
    type: String,
    required: true,
  },

  imageId: {
    type: String,
    required: true,
  },
  
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", 
    required: true,
  },

  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],

  comment: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment", 
    },
  ],
}, {
  timestamps: true,
});

const Blog = mongoose.model("Blog", BlogSchema);

module.exports = Blog;
