import React from "react";

function Sidebar({ filters, setFilters }) {
  return (
    <div className="w-64 bg-[#1B1D1F] rounded-xl shadow-lg p-6 text-white font-vietnam">
      <div className="mb-4">
        <label className="block mb-2 font-semibold">Filter by Population</label>
        <select
          value={filters.population}
          onChange={(e) =>
            setFilters({ ...filters, population: e.target.value })
          }
          className="w-full px-3 py-2 rounded-md bg-[#2A2C2E] text-white cursor-pointer"
        >
          <option value="">All</option>
          <option value="1B">Above 1B</option>
          <option value="100M">Above 100M</option>
          <option value="10M">Above 10M</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold">Filter by Region</label>
        <select
          value={filters.region}
          onChange={(e) => setFilters({ ...filters, region: e.target.value })}
          className="w-full px-3 py-2 rounded-md bg-[#2A2C2E] text-white cursor-pointer"
        >
          <option value="">All</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-2 font-semibold">Other Filters</label>
        <div className="flex items-center gap-2 mb-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.independent}
            onChange={(e) =>
              setFilters({ ...filters, independent: e.target.checked })
            }
            className="cursor-pointer"
          />
          <span>Independent Countries</span>
        </div>
        <div className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.unMember}
            onChange={(e) =>
              setFilters({ ...filters, unMember: e.target.checked })
            }
            className="cursor-pointer"
          />
          <span>United Nations Members</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
