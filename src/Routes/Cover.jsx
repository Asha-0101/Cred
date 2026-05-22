import React from "react";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

import bgVideo from "../assets/images/Cover.mp4";
import logo from "../assets/images/logo.png";
import qrImage from "../assets/images/image.webp";

const Cover = () => {
  return (
    <div className="w-full min-h-screen text-white relative overflow-hidden">
      
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src={bgVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Main Content */}
      <div className="relative z-10">
        
        {/* Header */}
        <header className="flex items-center justify-between px-16 py-5">
          
          {/* Logo */}
          <div>
            <img
              src={logo}
              alt="logo"
              className="w-[170px] h-[170px] object-contain"
            />
          </div>

          {/* Menu Box */}
          <div className="flex items-center border border-gray-500 backdrop-blur-sm bg-black/10">
            
            {/* Text */}
            <div className="px-8 py-5 border-r border-gray-500">
              <p className="text-[10px] tracking-[3px] leading-5 uppercase text-white">
                Cred Indusind Bank <br />
                Rupay Credit Card
              </p>
            </div>

            {/* Menu Icon */}
            <div className="px-6">
              <HiOutlineMenuAlt3 className="text-4xl text-white cursor-pointer" />
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="flex flex-col items-center justify-center text-center -mt-6 px-4">
          
          <h1 className="text-[120px] leading-[105px] font-semibold font-serif text-white">
            crafted for the <br />
            creditworthy
          </h1>

          <p className="mt-8 text-2xl leading-10 text-gray-300">
            CRED is a members-only club that enables the <br />
            trustworthy to make financial progress
          </p>
        </section>
      </div>

      {/* Fixed QR Section */}
      <div className="fixed bottom-10 right-10 border border-gray-600 px-7 py-5 flex items-center gap-5 bg-black/20 backdrop-blur-md z-50">
        
        {/* QR Image */}
        <img
          src={qrImage}
          alt="QR Code"
          className="w-[100px] h-[100px] object-cover"
        />

        {/* QR Text */}
        <div>
          <h2 className="text-3xl font-light leading-tight text-white">
            download <br />
            CRED
          </h2>
        </div>
      </div>
    </div>
  );
};

export default Cover;