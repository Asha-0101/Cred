// Header.jsx

import React, { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

import logo from "../assets/images/logo.png";

import nav1 from "../assets/images/nav1.webp";
import nav2 from "../assets/images/nav2.webp";
import nav3 from "../assets/images/nav3.webp";
import nav4 from "../assets/images/nav4.webp";
import nav5 from "../assets/images/nav5.webp";

const navCards = [
  {
    image: nav2,
    title: "MONEY",
    desc: "track, analyze, and reflect on your financial behavior",
  },
  {
    image: nav3,
    title: "GARAGE",
    desc: "manage, maintain, and obsess over your cars",
  },
  {
    image: nav4,
    title: "PAY ANYONE",
    desc: "pay anyone, no matter what UPI app they're on",
  },
  {
    image: nav5,
    title: "WORK FOR CRED",
    desc: "apply to build the most trustworthy community",
  },
];

function Header() {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      {/* HEADER */}
      <header className="flex items-center justify-between px-8 md:px-16 py-5 absolute top-0 left-0 w-full z-50">
        

        {/* Right Menu */}
        <div className="flex items-center border border-gray-600 bg-black/20 backdrop-blur-sm">
          
          {/* Text */}
          <div className="px-6 py-4 border-r border-gray-600 hidden md:block">
            <p className="text-[10px] tracking-[3px] uppercase leading-5 text-white">
              Cred Indusind Bank <br />
              Rupay Credit Card
            </p>
          </div>

          {/* Menu Icon */}
          <button
            onClick={() => setOpenMenu(true)}
            className="px-5 py-5"
          >
            <HiOutlineMenuAlt3 className="text-4xl text-white" />
          </button>
        </div>
      </header>

      {/* FULL SCREEN NAVBAR */}
      <div
        className={`fixed inset-0 bg-black z-[999] transition-all duration-500 ${
          openMenu
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      >
        
        <div className="w-full h-full px-8 md:px-20 py-12 overflow-y-auto">
          
          {/* TOP */}
          <div className="flex items-start justify-between">
            
            {/* Logo */}
            <img
              src={logo}
              alt="logo"
              className="w-[120px] object-contain"
            />

            {/* Close Button */}
            <button
              onClick={() => setOpenMenu(false)}
              className="border border-gray-700 w-20 h-20 flex items-center justify-center hover:bg-white hover:text-black transition"
            >
              <HiOutlineX className="text-5xl" />
            </button>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-16 mt-10">
            
            {/* LEFT MENU */}
            <div className="space-y-8">
              
              {[
                "WHAT'S NEW",
                "PAYMENTS",
                "UPGRADES",
                "COMPANY",
                "INSIDER PERKS",
              ].map((item, index) => (
                <div
                  key={index}
                  className={`border-b border-zinc-800 pb-8 ${
                    index === 0
                      ? "bg-gradient-to-r from-zinc-900 to-transparent px-4 pt-4"
                      : ""
                  }`}
                >
                  <h2 className="text-2xl tracking-[8px] text-gray-300">
                    {item}
                  </h2>
                </div>
              ))}
            </div>

            {/* RIGHT SIDE */}
            <div>
              
              {/* Main Banner */}
              <div className="relative border border-zinc-700 overflow-hidden">
                
                <img
                  src={nav1}
                  alt="banner"
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4 bg-black px-4 py-2 text-xs tracking-[3px] uppercase border border-zinc-700">
                  New Launch
                </div>
              </div>

              {/* Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
                
                {navCards.map((card, index) => (
                  <div key={index} className="text-center">
                    
                    <div className="overflow-hidden border border-zinc-800">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-[220px] object-cover hover:scale-105 transition duration-500"
                      />
                    </div>

                    <h3 className="mt-6 text-3xl tracking-[5px] font-semibold">
                      {card.title}
                    </h3>

                    <p className="mt-4 text-gray-500 leading-8 text-lg">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;