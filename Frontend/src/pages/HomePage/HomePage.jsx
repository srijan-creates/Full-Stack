import axios from "axios";
import { useEffect, useState } from "react";
import { formatDate } from "../../utils/formatDate";

const HomePage = () => {
  const [blogs, setBlogs] = useState([]);
  async function fetchBlog() {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/blogs`);
      setBlogs(res.data.blogs);
      console.log(res.data.blogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  }

  useEffect(() => {
    fetchBlog();
  }, []);
  return (
    <div className="w-full px-4 sm:px-6 md:px-10 lg:px-20 py-10">
      {blogs.map((blog) => (
        <div
          key={blog._id}
          className="my-10 flex flex-col-reverse md:flex-row gap-6 md:gap-10 border-b pb-10"
        >
          <div className="w-full md:w-[60%] flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img
                src="https://res.cloudinary.com/dlrmobpby/image/upload/v1753687478/blog%20app/ouf5u63tbbnfgxaufnxd.png"
                alt={blog.creator.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <p className="text-sm font-semibold text-gray-800">
                {blog.creator.name}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                {blog.title}
              </h2>
              <p className="text-gray-700 line-clamp-3">{blog.description}</p>
              <p className="text-sm text-gray-500">
                {formatDate(blog.createdAt)}
              </p>
            </div>
          </div>

          <div className="w-full md:w-[40%] flex justify-center">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full max-h-60 object-cover rounded-lg shadow-sm"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomePage;