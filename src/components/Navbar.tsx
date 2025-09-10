import logo from "../assets/Netflix_Logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex flex-col px-5 md:px-10 transition-all duration-300 ease-in-out text-white">
      <div className="flex items-center justify-between py-4">
        {/* Logo */}
        <div className="flex gap-x-6 md:gap-x-8 items-center">
          <Link to="/" className="hover:text-gray-300">
            <img src={logo} alt="Netlix Logo" className="w-28" />
          </Link>
          {/* Navigation  link */}
          <nav className="text-sm lg:flex space-x-4">
            <Link to="/" className="hover:text-gray-300">
              Home
            </Link>
            <Link to="/" className="hover:text-gray-300">
              TV Shows
            </Link>
            <Link to="/" className="hover:text-gray-300">
              Movies
            </Link>
            <Link to="/" className="hover:text-gray-300">
              News & Popular
            </Link>
            <Link to="/myList" className="hover:text-gray-300">
              My List
            </Link>
            <Link to="/" className="hover:text-gray-300">
              Browse by Languages
            </Link>
          </nav>
        </div>
        {/* Icons and profiles */}

        <div className="flex items-center space-x-4">
            {/* Search Container */}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
