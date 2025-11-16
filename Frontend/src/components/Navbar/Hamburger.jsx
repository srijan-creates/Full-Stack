import { useState } from "react";
import { FaBars, FaTimes, FaPlus } from "react-icons/fa";
import { Link } from "react-router-dom";

const Hamburger = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-2xl text-blue-600"
        aria-label="Toggle menu"
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {open && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 flex flex-col gap-4 absolute top-full left-0 w-full z-50">
          <div className="flex">
            <input
              type="search"
              placeholder="Search Blogs"
              className="flex-1 border border-gray-300 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400"
            />
            <button
              type="submit"
              className="btn-primary rounded-l-none rounded-r-md px-4 py-2"
            >
              Search
            </button>
          </div>

          <div className="btn-primary flex items-center justify-center p-2 gap-1 cursor-pointer rounded-md">
            <FaPlus />
            Post
          </div>

          <Link to="/signin" onClick={() => setOpen(false)}>
            <button className="btn-primary w-full px-4 py-2 rounded-md">
              Log in
            </button>
          </Link>

          <Link to="/signup" onClick={() => setOpen(false)}>
            <button className="btn-primary w-full px-4 py-2 rounded-md">
              Sign Up
            </button>
          </Link>
        </div>
      )}
    </>
  );
};

export default Hamburger;
