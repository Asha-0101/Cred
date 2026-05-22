import React from "react";

// Import Images
import scanPay from "../assets/images/scan-n-pay.jpg";
import creditUpi from "../assets/images/cc-on-upi.jpg";
import tapPay from "../assets/images/tap-n-pay.jpg";
import p2p from "../assets/images/p2p.jpg";
import garage from "../assets/images/garage.jpg";

const cards = [
  {
    title: "scan & pay any UPI QR",
    subtitle: "SCAN & PAY",
    image: scanPay,
  },
  {
    title: "UPI payments. on credit.",
    subtitle: "UPI ON CREDIT",
    image: creditUpi,
  },
  {
    title: "tap your phone. pay on credit.",
    subtitle: "TAP TO PAY",
    image: tapPay,
  },
  {
    title: "send money to any UPI app",
    subtitle: "PAY ANYONE",
    image: p2p,
  },
  {
    title: "manage your cars' vitals",
    subtitle: "CRED GARAGE",
    image: garage,
  },
];

const Upgrade = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white overflow-hidden">
      
      {/* Hero Section */}
      <div className="px-6 md:px-16 py-20">
        <h2
          className="
            text-5xl
            sm:text-6xl
            md:text-7xl
            lg:text-[90px]
            font-serif
            font-bold
            leading-tight
          "
        >
          Upgrade Your Life <br />
          Bit By Bit.
        </h2>
      </div>

      {/* Cards Section */}
      <div className="w-full overflow-x-auto scrollbar-hide px-6 md:px-16 pb-20">
        
        <div className="flex gap-6 w-max">
          {cards.map((card, index) => (
            <div
              key={index}
              className="
                relative
                min-w-[320px]
                sm:min-w-[400px]
                md:min-w-[500px]
                h-[500px]
                rounded-2xl
                overflow-hidden
                bg-zinc-900
                flex-shrink-0
                group
              "
            >
              
              {/* Background Image */}
              <img
                src={card.image}
                alt={card.title}
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-105
                  transition
                  duration-500
                "
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/45" />

              {/* Content */}
              <div className="relative z-10 p-8 flex flex-col">
                
                {/* Subtitle */}
                <p className="text-sm tracking-[4px] text-gray-300 uppercase mb-6">
                  {card.subtitle}
                </p>

                {/* Title */}
                <h3 className="text-4xl md:text-5xl font-bold leading-tight max-w-md mb-8">
                  {card.title}
                </h3>

                {/* Button */}
                <button
                  className="
                    border
                    border-white/40
                    px-8
                    py-4
                    w-fit
                    text-sm
                    tracking-[3px]
                    uppercase
                    hover:bg-white
                    hover:text-black
                    transition
                  "
                >
                  Know More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Upgrade;