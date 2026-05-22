import React from "react";
import scanPay from "../assets/images/faver.mp4";

const Faver = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={scanPay} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center">
        
        <h1
          className="
            text-white
            font-serif
            font-bold
            leading-none
            text-5xl
            sm:text-6xl
            md:text-7xl
            lg:text-[120px]
            max-w-6xl
          "
        >
          feel the odds fall
          <br />
          in your favor
        </h1>

        <p
          className="
            mt-10
            text-gray-300
            text-base
            sm:text-lg
            md:text-xl
            max-w-4xl
            leading-relaxed
          "
        >
          unlock cashback, exclusive rewards from select brands,
          and special access to curated products and experiences.
        </p>
      </div>
    </section>
  );
};

export default Faver;