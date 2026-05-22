import React from "react";
import bgVideo from "../assets/images/creditcard.mp4";

const Creditcard = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white px-6 md:px-20 py-20">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* LEFT SIDE TEXT */}
        <div>
          <h1
            className="
              text-5xl
              sm:text-6xl
              md:text-7xl
              lg:text-[70px]
              font-serif
              font-bold
              leading-none
            "
          >
            do more with
            <br />
            your credit cards
          </h1>

          <p
            className="
              text-gray-400
              mt-10
              text-lg
              md:text-2xl
              leading-relaxed
              max-w-2xl
            "
          >
            manage your credit cards better and improve your
            credit score: receive payment reminders, uncover
            hidden fees, get spending insights, and discover
            ways to maximize card benefits.
          </p>
        </div>

        {/* RIGHT SIDE VIDEO */}
        <div className="flex justify-center">
          <video
            src={bgVideo}
            autoPlay
            loop
            muted
            playsInline
            className="
              w-full
              max-w-md
              rounded-3xl
              object-cover
            "
          />
        </div>

      </div>
    </div>
  );
};

export default Creditcard;