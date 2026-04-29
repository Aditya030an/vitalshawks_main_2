

import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import logo from "./photos/finalewhite.png";
import { Link } from "react-router-dom";
// import logo from "./photos/resized.png";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Services", path: "/" },
    { name: "Industry", path: "/Industries" },
    // { name: "Clients", path: "/Client" },
    { name: "Pricing", path: "/Pricing" },
    // { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%]">
      
      {/* Navbar Container */}
      <div className="flex items-center justify-between px-8 py-3 rounded-2xl 
      bg-black/60 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        
        {/* Logo */}
        <NavLink to="/" className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-28 md:h-32 w-auto object-contain bg-whiteopacity-90 hover:opacity-100 transition duration-300"
          />
        </NavLink>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-12 text-[13px] tracking-[0.2em] uppercase">
          
          {links.map((item, i) => (
            <NavLink
              key={i}
              to={item.path}
              className={({ isActive }) =>
                `relative group transition duration-300 ${
                  isActive ? "text-white" : "text-gray-400"
                }`
              }
            >
              <span className="group-hover:text-white transition duration-300">
                {item.name}
              </span>

              {/* underline */}
              <span className="absolute left-0 -bottom-2 w-0 h-[1px] bg-white/70 transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}

         
        </nav>

        {/* Mobile Icon */}
        <div className="md:hidden text-white text-xl">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden mt-3 rounded-xl overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-black/90 backdrop-blur-xl border border-white/10 px-6 py-6 space-y-5">
          
          {links.map((item, i) => (
            <NavLink
              key={i}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="block text-gray-300 hover:text-white transition"
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}