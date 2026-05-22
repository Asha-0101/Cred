import React from "react";
import { CiLock } from "react-icons/ci";

const Data = () => {
  return (
    <section className="w-full min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">
      
      <div className="max-w-9xl mx-auto text-center">
        
        {/* Icon */}
        <div className="flex justify-center mb-10">
          <div className="border-[5px] border-white w-28 h-32 rounded-b-3xl flex items-center justify-center relative">
            

            {/* Lock Icon */}
            <CiLock className="text-white text-4xl" />
          </div>
        </div>

        {/* Small Heading */}
        <p
          className="
            uppercase
            tracking-[10px]
            text-sm
            sm:text-base
            md:text-lg
            font-medium
            text-white
            mb-14
          "
        >
          Your data isn't our business. Keeping it safe is.
        </p>

        {/* Main Text */}
        <h1
          className="
            text-zinc-800
            font-semibold
            leading-tight
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            max-w-6xl
            mx-auto
          "
        >
          all your personal data and
          <br />
          transactions are encrypted and
          <br />
          secured. there's no room for mistakes
          <br />
          because we didn't leave any.
        </h1>
      </div>
    </section>
  );
};

export default Data;