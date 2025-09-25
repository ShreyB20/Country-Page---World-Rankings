import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React, { useEffect, useState } from "react";
import TopBar from "./TopBar";

export default function DemoTable() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const itemsPerPage = 20;

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,area,region"
    )
      .then((res) => res.json())
      .then((json) => {
        setData(json.slice(0, 100)); 
      })
      .catch((err) => console.error(err));
  }, []);

  const filteredData = data.filter((country) =>
    country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="bg-[#1B1D1F] rounded-xl shadow-lg min-h-screen flex flex-col">
      <TopBar totalCountries={filteredData.length} onSearch={setSearchTerm} />

      {filteredData.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-white py-20">
          <h2 className="text-2xl font-bold mb-2">No countries found</h2>
          <p className="text-gray-400 text-md">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <>
          <Table className="text-white font-vietnam font-semibold text-md">
            <TableHeader>
              <TableRow>
                <TableHead className="text-white font-vietnam font-semibold text-lg">
                  Flag
                </TableHead>
                <TableHead className="text-white font-vietnam font-semibold text-lg">
                  Name
                </TableHead>
                <TableHead className="text-white font-vietnam font-semibold text-lg">
                  Population
                </TableHead>
                <TableHead className="text-white font-vietnam font-semibold text-lg">
                  Area (km²)
                </TableHead>
                <TableHead className="text-white font-vietnam font-semibold text-lg">
                  Region
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {currentData.map((country, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <img
                      src={country.flags.png}
                      alt={country.name.common}
                      className="w-8 h-5 object-cover"
                    />
                  </TableCell>
                  <TableCell>{country.name.common}</TableCell>
                  <TableCell>{country.population.toLocaleString()}</TableCell>
                  <TableCell>{country.area.toLocaleString()}</TableCell>
                  <TableCell>{country.region}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex justify-center gap-3 mt-4 pb-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-3 py-1 bg-gray-700 rounded text-white disabled:opacity-50 font-semibold"
            >
              Prev
            </button>

            <span className="text-white font-semibold">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-3 py-1 bg-gray-700 rounded text-white disabled:opacity-50 font-semibold"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
