import { FaFacebook, FaPlus } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import Hamburger from "./Hamburger";

const Navbar = () => {
  return (
    <div>
      <nav className="relative flex items-center justify-between px-6 py-4 bg-white shadow-md gap-4">
        <Link to="/">
          <div className="flex items-center gap-2">
            <FaFacebook className="text-blue-600 text-4xl" />
          </div>
        </Link>

        <div className="hidden md:flex flex-1 max-w-full mx-4">
          <input
            type="search"
            placeholder="Search Blogs"
            className="flex-1 border border-gray-300 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400"
          />
          <button
            type="submit"
            className="btn-primary rounded-l-none rounded-r-md p-2"
          >
            Search
          </button>
        </div>

        <div className="hidden md:flex items-center gap-4 ml-4">
          <div className="btn-primary flex items-center p-2 gap-1 cursor-pointer">
            <FaPlus />
            Post
          </div>

          <Link to="/signin">
            <button className="btn-primary px-4 py-2">Log in</button>
          </Link>

          <Link to="/signup">
            <button className="btn-primary px-4 py-2">Sign Up</button>
          </Link>
        </div>

        <Hamburger />
      </nav>

      <Outlet />
    </div>
  );
};

export default Navbar;
