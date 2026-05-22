import React, { useState } from "react";
import qrImage from "../assets/images/image.webp";
import logo from "../assets/images/logo.png";
import { FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    title: "about CRED",
    desc: "CRED is a members-only club that rewards trustworthy individuals with financial and lifestyle progress. members are rewarded with exclusive perks and privileges for making sound financial decisions.",
  },
  {
    title: "getting a membership",
    desc: "to become a CRED member, you need a credit score of 750 or above. you can apply for membership by signing up on CRED.",
  },
  {
    title: "the CRED member experience",
    desc: "CRED's suite of products is designed to help the creditworthy fast-track their financial & lifestyle progress.",
  },
  {
    title: "checking your credit score",
    desc: "members can check and refresh their credit score on the CRED app anytime without extra charges.",
  },
  {
    title: "banks supported on CRED",
    desc: "CRED supports payments for HDFC, ICICI, SBI, AXIS, HSBC and many more banks.",
  },
];

const Faqs = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative w-full bg-black text-white px-6 md:px-16 py-16 overflow-hidden border-t border-zinc-800">
      
      {/* Top FAQ Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-center gap-3 mb-20"
      >
        <h2 className="uppercase tracking-[6px] mt-2 text-xl font-semibold">
          FAQs
        </h2>

        <FaChevronUp
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* FAQ Content */}
      <div
        className={`transition-all duration-700 overflow-hidden ${
          open ? "max-h-[3000px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto space-y-16">
          {faqData.map((item, index) => (
            <div key={index}>
              
              {/* Question */}
              <h3 className="text-3xl md:text-4xl font-semibold mb-8">
                {item.title}
              </h3>

              {/* Answer */}
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Fixed Logo */}
      <div className="fixed bottom-8 right-8 z-50">
        <img
          src={logo}
          alt="CRED Logo"
          className="w-20 md:w-24 object-contain"
        />
      </div>
    </section>
  );
};

export default Faqs;