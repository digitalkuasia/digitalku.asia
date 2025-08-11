import React from "react";
import Hero from "../Components/Hero";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";

const SiteLayout = ({ children }) => {
  return (
    <>
      <div className="bg-gray-900">
        <Navbar />
        {/* <Hero /> */}
      </div>
      <main className="text-white bg-gray-900">{children}</main>
      <Footer />
    </>
  );
};

export default SiteLayout;
