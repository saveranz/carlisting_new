import React from "react";
import PrimaryButton from "./PrimaryButton";

const HeroSection = ({ onOrder }) => {
  return (
    <section className="w-full py-20 md:py-28">
      <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        <div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 leading-tight">
            Experience{" "}
            <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
              Excellence
            </span>
            <br />
            in Motion
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Discover premium vehicles that redefine luxury and performance. 
            Our expertly curated collection features the finest automobiles, 
            each meticulously inspected and ready to deliver an unparalleled 
            driving experience with comprehensive warranty coverage.
          </p>
          <PrimaryButton label="Explore Collection" onClick={onOrder} />
        </div>

        <div>
          <img
            src="https://images.pexels.com/photos/358070/pexels-photo-358070.jpeg?auto=compress&cs=tinysrgb&h=627&w=1200"
            alt="Car showcase"
            className="rounded-3xl shadow-2xl w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
