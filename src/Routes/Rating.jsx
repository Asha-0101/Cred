import React from "react";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const Rating = () => {
  return (
    <section className="w-full h-[400px] text-white flex items-center justify-center px-6 md:px-16 bg-zinc-900">
      
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left Content */}
        <div>
          <p
            className="
              uppercase
              tracking-[8px]
              text-sm
              md:text-base
              font-medium
              text-white
              mb-8
            "
          >
            Trusted by 15M members
          </p>

          <h1
            className="
              font-serif
              font-bold
              leading-none
              text-6xl
              sm:text-7xl
              md:text-8xl
              lg:text-[90px]
            "
          >
            the proof
            <br />
            writes itself
          </h1>
        </div>

        {/* Right Ratings */}
        <div className="flex flex-col sm:flex-row gap-16 lg:justify-end">
          
          {/* App Store */}
          <div>
            <div className="flex items-center gap-1 text-white text-2xl mb-6">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>

            <h2 className="text-7xl font-bold leading-none">
              4.8
              <span className="text-4xl text-gray-400">/5</span>
            </h2>

            <p className="mt-6 tracking-[8px] text-gray-500 uppercase text-sm">
              App Store
            </p>
          </div>

          {/* Play Store */}
          <div>
            <div className="flex items-center gap-1 text-white text-2xl mb-6">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStarHalfAlt />
            </div>

            <h2 className="text-7xl font-bold leading-none">
              4.8
              <span className="text-4xl text-gray-400">/5</span>
            </h2>

            <p className="mt-6 tracking-[8px] text-gray-500 uppercase text-sm">
              Play Store
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Rating;