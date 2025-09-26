import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React, { useState } from "react";
import TopBar from "./TopBar";

export default function DemoTable({ data, onSearch }) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = data.slice(startIndex, endIndex);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  return (
    <div className="bg-[#1B1D1F] rounded-xl shadow-lg min-h-screen flex flex-col">
      <TopBar totalCountries={data.length} onSearch={onSearch} />

      {data.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-white py-20">
          <h2 className="text-2xl font-bold mb-2">No countries found</h2>
          <p className="text-gray-400 text-md">
            Try adjusting your search or filters
          </p>
        </div>
      ) : (
        <>
          <Table className="text-white font-vietnam font-semibold text-md border-none">
            <TableHeader>
              <TableRow className="border-none">
                <TableHead className="border-none text-white font-semibold text-lg">
                  Flag
                </TableHead>
                <TableHead className="border-none text-white font-semibold text-lg">
                  Name
                </TableHead>
                <TableHead className="border-none text-white font-semibold text-lg">
                  Population
                </TableHead>
                <TableHead className="border-none text-white font-semibold text-lg">
                  Area (km²)
                </TableHead>
                <TableHead className="border-none text-white font-semibold text-lg">
                  Region
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody className="divide-none">
              {currentData.map((country, i) => (
                <TableRow
                  key={i}
                  className="border-none hover:bg-[#2A2C2E] transition-colors cursor-pointer"
                >
                  <TableCell className="border-none">
                    <img
                      src={country.flags.png}
                      alt={country.name.common}
                      className="w-8 h-5 object-cover"
                    />
                  </TableCell>
                  <TableCell className="border-none">
                    {country.name.common}
                  </TableCell>
                  <TableCell className="border-none">
                    {country.population.toLocaleString()}
                  </TableCell>
                  <TableCell className="border-none">
                    {country.area.toLocaleString()}
                  </TableCell>
                  <TableCell className="border-none">
                    {country.region}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex justify-center gap-3 mt-4 pb-6">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className="px-3 py-1 bg-gray-700 rounded text-white disabled:opacity-50 font-semibold cursor-pointer hover:bg-[#2A2C2E] transition"
            >
              Prev
            </button>

            <span className="text-white font-semibold">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className="px-3 py-1 bg-gray-700 rounded text-white disabled:opacity-50 font-semibold cursor-pointer hover:bg-[#2A2C2E] transition"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}
