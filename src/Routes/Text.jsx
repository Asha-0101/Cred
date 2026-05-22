import React, { useEffect, useRef } from "react";

const Text = () => {
  const textRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      textRef.current.forEach((el) => {
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 100) {
          el.classList.add("text-white");
          el.classList.remove("text-gray-800");
        } else {
          el.classList.add("text-gray-800");
          el.classList.remove("text-white");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const lines = [
    "the story of CRED",
    "begins with trust. we",
    "believe individuals",
    "who've proven their",
    "trustworthiness",
    "deserve better: better",
    "experiences, better",
    "rewards, better rules.",
    "this is the status quo",
    "we're building. make",
    "it to the club, and",
    "experience the",
    "ascension yourself.",
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-10 py-32">
      
      {/* Top Small Text */}
      <div className="w-full max-w-2xl mb-20">
        <h2 className="text-2xl tracking-[8px] font-bold uppercase text-left">
          NOT EVERYONE MAKES IT IN.
        </h2>
      </div>

      {/* Animated Text */}
      <div className="max-w-2xl w-full">
        {lines.map((line, index) => (
          <h1
            key={index}
            ref={(el) => (textRef.current[index] = el)}
            className="text-[70px] leading-[85px] mb-[30px] font-serif text-gray-800 transition-all duration-700"
          >
            {line}
          </h1>
        ))}
      </div>
    </div>
  );
};

export default Text;