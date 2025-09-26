import React from "react";
import SearchIcon from "../assets/Search.svg";

function TopBar({ totalCountries, onSearch }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
      <h2 className="text-white font-vietnam font-semibold text-lg">
        Found {totalCountries} countries
      </h2>

      <div className="relative w-72">
        <img
          src={SearchIcon}
          alt="Search"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none"
        />

        <input
          type="text"
          placeholder="Search by Name, Region"
          onChange={(e) => onSearch(e.target.value)}
          className=" pl-12 pr-4 py-2 rounded-md bg-[#2A2C2E] text-white 
                   placeholder-gray-400 focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 w-72"
        />
      </div>
    </div>
  );
}

export default TopBar;
