import React from "react";
import MyBackgroundImage from "../assets/hero-image.jpg";
import DemoTable from "@/components/DemoTable";

function LandingPage() {
  return (
    <div className="bg-[#282B30] min h-screen">
      <div
        className="bg-cover bg-center h-[35vh]"
        style={{ backgroundImage: `url(${MyBackgroundImage})` }}
      ></div>
      <main className="p-6 mt-10 relative z-10">
        <h2 className="text-xl font-bold mb-4 bg-[#282B30] border text-white">
          Country Rankings
        </h2>
        <DemoTable />
      </main>
    </div>
  );
}

export default LandingPage;
