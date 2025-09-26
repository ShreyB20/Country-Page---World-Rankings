import React, { useEffect, useState } from "react";
import MyBackgroundImage from "../assets/hero-image.jpg";
import DemoTable from "@/components/DemoTable";
import LogoImage from "../assets/Logo.svg";
import Sidebar from "@/components/Sidebar";

function LandingPage() {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    population: "",
    region: "",
    independent: false,
    unMember: false,
    search: "",
  });

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,area,region,independent,unMember"
    )
      .then((res) => res.json())
      .then((json) => setData(json.slice(0, 100)))
      .catch((err) => console.error(err));
  }, []);

  const filteredData = data.filter((country) => {
    if (
      filters.search &&
      !country.name.common.toLowerCase().includes(filters.search.toLowerCase())
    )
      return false;

    if (filters.population === "1B" && country.population <= 1_000_000_000)
      return false;
    if (filters.population === "100M" && country.population <= 100_000_000)
      return false;
    if (filters.population === "10M" && country.population <= 10_000_000)
      return false;

    if (filters.region && country.region !== filters.region) return false;

    if (filters.independent && !country.independent) return false;

    if (filters.unMember && !country.unMember) return false;

    return true;
  });

  return (
    <div className="bg-[#282B30] min h-full">
      <div
        className="relative bg-cover bg-center h-[35vh] flex justify-center items-center"
        style={{ backgroundImage: `url(${MyBackgroundImage})` }}
      >
        <img
          className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]"
          src={LogoImage}
          alt="Logo"
        />
      </div>

      <div className="relative -mt-10 max-w-full mx-8 bg-[#1B1D1F] rounded-xl shadow-lg p-6 flex gap-6">
        <div className="w-1/4">
          <Sidebar filters={filters} setFilters={setFilters} />
        </div>

        <div className="flex-1">
          <DemoTable
            data={filteredData}
            onSearch={(search) => setFilters({ ...filters, search })}
          />
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
