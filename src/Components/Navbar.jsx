import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-purple-700 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo / Brand */}
        <Link to="/home">
          <h1 className="text-white text-2xl font-bold">
            Lumves CRM
          </h1>
        </Link>
        {/* Menu */}
        <ul className="flex gap-6 text-white font-medium">
          <li>
            <Link to="/about"
              className="hover:text-purple-200 transition"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link to="/contactus"
              className="hover:text-purple-200 transition"
            >
              Contact Us
            </Link>
          </li>
          <li>
            <div class="relative inline-block group">
              {/* <!-- Button --> */}
              <button
                className=" text-white px-4  "
              >
                Policy
              </button>

              {/* <!-- Dropdown Content --> */}
              <div
                className="absolute hidden min-w-[160px] bg-gray-100 shadow-lg z-10 group-hover:block"
              >
                <Link

                  className="block px-4 py-3 text-black hover:bg-gray-300"
                >
                  Privacy Policy
                </Link>
                <Link

                  className="block px-4 py-3 text-black hover:bg-gray-300"
                >
                  Refund Policy
                </Link>
                <Link

                  className="block px-4 py-3 text-black hover:bg-gray-300"
                >
                  Terms and Services
                </Link>

              </div>
            </div>
          </li>
        </ul>

      </div>
    </nav>
  );
};

export default Navbar;
