import { useState, useEffect } from "react";
import {
  FaSearch,
  FaMoon,
  FaSun,
  FaShoppingCart,
  FaEnvelope,
  FaCog,
} from "react-icons/fa";
import { MdArrowDropDown } from "react-icons/md";

export default function Header({ toggleSidebar }) {
  const [darkMode, setDarkMode] = useState(false);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, [darkMode]);
  return (
    <div className="navbar bg-base-100 border-b px-4 sticky top-0 z-50">
      {/* Left section */}
      <div className="flex items-center gap-4">
        {/* Sidebar toggle */}
        <button className="btn btn-ghost btn-circle" onClick={toggleSidebar}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h12" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 18h16" />
          </svg>
        </button>

        {/* Search box */}
        <div className="relative w-64">
          {/* Search Icon */}
          {/* Search Input */}
          <input
            type="text"
            placeholder="Search for results..."
            className="w-full pl-2 pr-3 py-2 rounded-md bg-base-400 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />{" "}
          <span className="absolute inset-y-0 right-3 flex items-center text-gray-400 pointer-events-none">
            <FaSearch size={16} />
          </span>
        </div>
      </div>

      {/* Right section */}
      <div className="ml-auto flex items-center gap-3">
        {/* Country dropdown */}                             
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-6 rounded-full">
              <img src="https://flagcdn.com/us.svg" alt="US flag" />
            </div>
            <MdArrowDropDown size={20} />
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-28"
          >
            <li>
              <a>
                <img src="https://flagcdn.com/gb.svg" className="w-5" /> UK
              </a>
            </li>
            <li>
              <a>
                <img src="https://flagcdn.com/in.svg" className="w-5" /> India
              </a>
            </li>
            <li>
              <a>
                <img src="https://flagcdn.com/de.svg" className="w-5" /> Germany
              </a>
            </li>
          </ul>
        </div>

        {/* Dark/Light toggle */}
        <button
          className="btn btn-ghost btn-circle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
        </button>

        {/* Product/cart */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <div className="indicator">
              <FaShoppingCart size={18} />
              <span className="badge badge-sm indicator-item">3</span>
            </div>
          </label>
          <div
            tabIndex={0}
            className="mt-3 card card-compact dropdown-content w-60 bg-base-100 shadow"
          >
            <div className="card-body">
              <span className="font-bold text-lg">3 Products</span>
              <span className="text-info">Subtotal: $120</span>
              <div className="card-actions">
                <button className="btn btn-primary btn-block">View cart</button>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle">
            <div className="indicator">
              <FaEnvelope size={18} />
              <span className="badge badge-sm indicator-item">4</span>
            </div>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-60"
          >
            <li>
              <a>New message from John</a>
            </li>
            <li>
              <a>Project update</a>
            </li>
            <li>
              <a>System alert</a>
            </li>
          </ul>
        </div>

        {/* Profile */}
        <div className="dropdown dropdown-end">
          <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
            <div className="w-8 rounded-full">
              <img
                src="https://randomuser.me/api/portraits/women/44.jpg"
                alt="profile"
              />
            </div>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-40"
          >
            <li>
              <a>Profile</a>
            </li>
            <li>
              <a>Settings</a>
            </li>
            <li>
              <a>Logout</a>
            </li>
          </ul>
        </div>

        {/* Settings icon */}
        <button className="btn btn-ghost btn-circle">
          <FaCog size={18} />
        </button>
      </div>
    </div>
  );
}
