import React from "react";
import qrImage from "../assets/images/image.webp";
import finalBg from "../assets/images/final.jpg";

const Final = () => {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-black bg-center bg-cover"
      style={{
        backgroundImage: `url(${finalBg})`,
      }}
    >
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-end min-h-screen px-6 md:px-20">
        
        <div className="max-w-2xl">
          
          {/* QR Box */}
          <div className="border border-gray-700 w-fit px-6 py-5 flex items-center gap-5 mb-14 bg-black/30 backdrop-blur-sm">
            <img
              src={qrImage}
              alt="QR Code"
              className="w-24 h-24 object-cover"
            />

            <h3 className="text-white text-3xl leading-tight font-medium">
              download
              <br />
              CRED
            </h3>
          </div>

          {/* Heading */}
          <h1
            className="
              text-white
              font-serif
              font-bold
              leading-none
              text-6xl
              sm:text-7xl
              md:text-8xl
              lg:text-[100px]
            "
          >
            not everyone
            <br />
            gets it
          </h1>

          {/* Paragraph */}
          <p
            className="
              mt-10
              text-gray-400
              text-lg
              md:text-2xl
              leading-relaxed
              max-w-2xl
            "
          >
            like all good things in life, earning a CRED membership
            is not easy; but the possibility of unlocking a greater
            future makes the effort worthwhile.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Final;