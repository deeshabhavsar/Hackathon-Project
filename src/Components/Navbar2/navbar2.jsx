import React from "react";
import { Link } from 'react-router-dom';
import { useState } from "react";
import { useLocation } from "react-router-dom";

import {
  Home,
  Users,
  FileText,
  MessageSquare,
  User
} from "lucide-react";

const Navbar2 = () => {
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation(); {/*to get current route location*/ }

  console.log(location); {/* For debugging: logs the current route location */ }

  const suggestions = ["John Doe", "Jane Smith",];

  return (
    <nav className="w-full bg-white shadow-md py-3 px-6 flex justify-between items-center fixed top-0 left-0 z-50">
      {/* Left side: User name or logo */}
      <div className="flex gap-0 items-center cursor-pointer">
        <h3 className="text-blue-800 font-bold text-3xl">Linked</h3>
        <img src={'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png'} alt="LinkedInLogo" className="w-7 h-7" />
      </div>


      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setTimeout(() => setSearchFocused(false), 200)} // delay for click
          className={`transition-all duration-300 ease-in-out rounded-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${searchFocused ? "w-72" : "w-48"
            }`}
        />

        {/* Dropdown for search suggestions */}
        {searchFocused && searchTerm && (
          <div className="absolute top-11 left-0 w-full bg-white border border-gray-200 rounded-md shadow-lg z-10">
            {suggestions
              .filter((item) =>
                item.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((item, index) => (
                <div
                  key={index}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-700"
                  onMouseDown={() => setSearchTerm(item)}
                >
                  {item}
                </div>
              ))}
            {suggestions.filter((item) =>
              item.toLowerCase().includes(searchTerm.toLowerCase())
            ).length === 0 && (
                <div className="px-4 py-2 text-gray-400 text-sm">
                  No results found
                </div>
              )}
          </div>
        )}
      </div>

      {/* Right side: Icons */}
      <div className="flex gap-8 items-center text-gray-600">
        <div className="flex flex-col items-center cursor-pointer hover:text-blue-700 transition">
          <Home className={`w-6 h-6 ${location.pathname === "/feeds" ? "text-black" : "text-gray-500"}`} />
          <span className="text-xs">Home</span>
        </div>
        <div className="flex flex-col items-center cursor-pointer hover:text-blue-700 transition">
          <Users className={`w-6 h-6 ${location.pathname === "/myNetwork" ? "text-black" : "text-gray-500"}`} />
          <span className="text-xs">My Network</span>
        </div>
        <div className="flex flex-col items-center cursor-pointer hover:text-blue-700 transition">
          <FileText className={`w-6 h-6 ${location.pathname === "/resume" ? "text-black" : "text-gray-500"}`} />
          <span className="text-xs">Resume</span>
        </div>
        <div className="flex flex-col items-center cursor-pointer hover:text-blue-700 transition">
          <MessageSquare className={`w-6 h-6 ${location.pathname === "/messages" ? "text-black" : "text-gray-500"}`} />
          <span className="text-xs">Messages</span>
        </div>
        <div className="flex flex-col items-center cursor-pointer hover:text-blue-700 transition">
          <User className={`w-6 h-6 ${location.pathname === "/me" ? "text-black" : "text-gray-500"}`} />
          <span className="text-xs">Me</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar2;
