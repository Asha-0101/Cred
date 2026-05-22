import React from "react";
import footerImage from "../assets/images/footer.webp";
import logo from "../assets/images/logo.png";
import securityImage from "../assets/images/security.webp";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white border-t border-zinc-800">
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left Side */}
          <div className="flex flex-col justify-between">
            
            {/* Logo */}
            <div>
              <div className="flex flex-col items-start gap-4">
                <img
                  src={logo}
                  alt="CRED Logo"
                  className="w-40 object-contain"
                />
              </div>
            </div>

            {/* Security Section */}
            <div className="mt-32">
              
              {/* Security Image */}
              <img
                src={securityImage}
                alt="Security"
                className="w-52 object-contain mb-6"
              />

              <h3 className="font-semibold text-lg mb-4">
                complete security. no asterisks.
              </h3>

              <p className="text-gray-500 max-w-sm leading-relaxed">
                CRED encrypts all data and transactions to ensure a
                completely secure experience for our members.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div>
            
            {/* Banner Image */}
            <div className="relative overflow-hidden border border-zinc-700 mb-16">
              <img
                src={footerImage}
                alt="Footer Banner"
                className="w-full h-full object-cover"
              />

              <div className="absolute top-3 left-3 bg-black px-3 py-1 text-xs tracking-[2px] uppercase">
                New Launch
              </div>
            </div>

            {/* Footer Links */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              
              {/* Column 1 */}
              <div>
                <h4 className="uppercase tracking-[4px] text-sm mb-6 font-semibold">
                  Upgrades
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>CRED money</li>
                  <li>CRED mint</li>
                  <li>CRED garage</li>
                  <li>CRED cash+</li>
                </ul>

                <h4 className="uppercase tracking-[4px] text-sm mt-10 mb-6 font-semibold">
                  Payments
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>Scan & Pay</li>
                  <li>Tap to Pay</li>
                  <li>Pay anyone</li>
                  <li>RuPay cards on UPI</li>
                </ul>
              </div>

              {/* Column 2 */}
              <div>
                <h4 className="uppercase tracking-[4px] text-sm mb-6 font-semibold">
                  Company
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>about CRED</li>
                  <li>careers</li>
                </ul>

                <h4 className="uppercase tracking-[4px] text-sm mt-10 mb-6 font-semibold">
                  Insider Perks
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>upgrade to UPI</li>
                </ul>

                <h4 className="uppercase tracking-[4px] text-sm mt-10 mb-6 font-semibold">
                  Design
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>NeoPOP</li>
                  <li>manifesto</li>
                </ul>
              </div>

              {/* Column 3 */}
              <div>
                <h4 className="uppercase tracking-[4px] text-sm mb-6 font-semibold">
                  Resources
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>partner with us</li>
                  <li>calculators</li>
                  <li>articles</li>
                  <li>tech blog</li>
                  <li>credit score guide</li>
                  <li>credit card payment guide</li>
                  <li>customer care</li>
                </ul>
              </div>

              {/* Column 4 */}
              <div>
                <h4 className="uppercase tracking-[4px] text-sm mb-6 font-semibold">
                  Policy
                </h4>

                <ul className="space-y-3 text-gray-500">
                  <li>transaction & user verification</li>
                  <li>Google API disclosure</li>
                  <li>UPI FAQ & grievances</li>
                  <li>returns and refunds</li>
                  <li>security</li>
                  <li>equal opportunity policy</li>
                  <li>investor relations</li>
                  <li>other disclosures</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600 text-sm">
          
          <p>
            copyright © 2020-26 Dreamplug Technologies Pvt Ltd.
          </p>

          <div className="flex items-center gap-6">
            <p>Privacy policy</p>
            <p>terms and conditions</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;