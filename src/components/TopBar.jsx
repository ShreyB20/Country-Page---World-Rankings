import React from "react";

function TopBar({ totalCountries, onSearch }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
      <h2 className="text-white font-vietnam font-semibold text-lg">
        Found {totalCountries} countries
      </h2>
      
      <input
        type="text"
        placeholder="Search by Name, Region, Subregion"
        onChange={(e) => onSearch(e.target.value)}
        className="px-4 py-2 rounded-md bg-[#2A2C2E] text-white 
                   placeholder-gray-400 focus:outline-none 
                   focus:ring-2 focus:ring-blue-500 w-72"
      />
    </div>
  );
}

export default TopBar;
