import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const AddBlog = () => {
  const navigate = useNavigate();
  const token = JSON.parse(localStorage.getItem("token"));

  const [blogData, setBlogData] = useState({
    title: "",
    description: "",
    image: null,
  });
  
  async function handlePostBlog() {
    try {
        const response = await axios.post(
            `${import.meta.env.VITE_API_URL}/blogs`,
            blogData,
            {
                headers: {
                    "Content-Type":"multipart/form-data",
                    Authorization: `Bearer ${token}`
                },
            }
        );
        toast.success(response.data.message);
    } catch (err) {
        toast.error(err.response.data.message);

    }
  }
    useEffect(() => {
    if (!token) return navigate("/signup");
  });

  return (
  
  <>
  <div className="max-w-xl w-full mx-auto p-4">
      <div className="mb-4">
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Title
        </label>
        <input
          id="title"
          type="text"
          placeholder="Enter blog title"
          onChange={(e) =>
            setBlogData((blogData) => ({ ...blogData, title: e.target.value }))
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700 mb-1"
        >
          Description
        </label>
        <input
          id="description"
          type="text"
          placeholder="Enter blog description"
          onChange={(e) =>
            setBlogData((blogData) => ({
              ...blogData,
              description: e.target.value,
            }))
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="image">
          {blogData.image ? (
            <img src={URL.createObjectURL(blogData.image)} alt="" />
          ) : (
            <div className="aspect-video bg-slate-500 flex justify-center items-center">
              Blog Images
            </div>
          )}
        </label>
        <input
          id="image"
          className="hidden"
          type="file"
          accept=".jpg, .png, .jpeg"
          onChange={(e) =>
            setBlogData((blogData) => ({
              ...blogData,
              image: e.target.files[0],
            }))
          }
        />
      </div>
      <button
        onClick={handlePostBlog}
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        Post Blog
      </button>
    </div>
  </>

)};

export default AddBlog;
