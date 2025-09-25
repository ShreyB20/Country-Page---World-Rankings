import React from "react";
import MyBackgroundImage from "../assets/hero-image.jpg";
import DemoTable from "@/components/DemoTable";
import LogoImage from "../assets/Logo.svg";


function LandingPage() {
  return (
    <div className="bg-[#282B30] min h-full">
      <div
        className=" relative bg-cover bg-center h-[35vh] flex justify-center items-center"
        style={{ backgroundImage: `url(${MyBackgroundImage})` }}
      >
        <img
          className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]"
          src={LogoImage}
          alt="Logo"
        />
      </div>
      <div className="relative -mt-20 max-w-full mx-8 bg-[#1B1D1F] rounded-xl shadow-lg p-6">
        <main className="max-w-5xl mx-auto p-4">
          <DemoTable />
        </main>
      </div>
    </div>
  );
}

export default LandingPage;
