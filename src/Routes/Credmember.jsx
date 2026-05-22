import React from "react";
import bgVideo from "../assets/images/Phone.mp4";

const Credmember = () => {
  return (
    <div className="bg-black">

      {/* VIDEO SECTION */}
      <div className="w-full h-screen overflow-hidden">
        <video
          src={bgVideo}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
      </div>

      {/* TEXT SECTION */}
      <div className="bg-black flex flex-col items-center justify-center text-center px-6 py-32">
        
        {/* Main Heading */}
        <h1
          className="
            text-white
            font-serif
            font-bold
            leading-none
            text-5xl
            sm:text-6xl
            md:text-8xl
            lg:text-[100px]
          "
        >
          all that you deserve.
          <br />
          and some more.
        </h1>

        {/* Paragraph */}
        <p
          className="
            text-gray-400
            mt-14
            max-w-4xl
            text-lg
            sm:text-xl
            md:text-3xl
            leading-relaxed
            font-light
          "
        >
          if you're a CRED member, you're already a step ahead.
          every experience you unlock takes you higher up the
          pedestal.
        </p>

      </div>
    </div>
  );
};

export default Credmember;