import React from "react";
import { FaUserCircle, FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Header() {
  const toggleSidebar = () => {
    document.body.classList.toggle("mobile-sidebar-open");
  };

  return (
    <header className=" sticky top-0 z-40 bg-[#fffcf5] shadow-sm">
      <div className=" flex items-center justify-between gap-3 ">
        <div className="py-3 bg-[#374375]">
          <Link
            to="/"
            className="flex-1  text-center sm:text-left title font-bold text-white text-2xl  px-4 py-3"
          >
            Trivia Trails
          </Link>
        </div>

        <div className="flex gap-2">
          <Link
            to="/profile"
            className="flex items-center justify-center px-4 py-2 text-[#374375] bg-white rounded-md shadow-sm"
          >
            <FaUserCircle className="mr-2 text-2xl" />
          </Link>
          <button
          type="button"
          onClick={toggleSidebar}
          className="lg:hidden flex items-center justify-center p-2 rounded-md bg-white shadow-sm text-[#374375]"
          aria-label="Open sidebar"
        >
          <FaBars className="text-xl" />
        </button>
        </div>
        
      </div>
    </header>
  );
}
