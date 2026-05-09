"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import RegistrationForm from "./RegistrationForm";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (showForm) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showForm]);

  // Scroll effect for glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
          scrolled
            ? "bg-[#030712]/80 backdrop-blur-xl border-b border-white/10 py-2 md:py-3"
            : "bg-transparent py-4 md:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-2">
          
          {/* --- Left: Logo --- */}
          <div className="flex items-center flex-1">
            <div className="relative h-8 w-8 md:h-12 md:w-12 overflow-hidden rounded-lg">
              <img
                src="/velocity-logo.jpg"
                alt="Velocity Logo"
                className="object-contain h-full w-full scale-125"
              />
            </div>
          </div>

          {/* --- Middle: Name (Desktop) --- */}
          <div className=" md:flex flex-col items-center flex-[2]">
            <h2 className=" text-md md:text-xl font-black tracking-[0.15em] text-white leading-none">
              VELOCITY
            </h2>
            <p className="text-[7.5px] md:text-[9px] uppercase tracking-[0.3em] text-emerald-400 font-bold mt-1">
              Corporate Training Center Pune
            </p>
          </div>

          {/* --- Right: CTA & Mobile Toggle --- */}
          <div className="flex items-center justify-end gap-4 flex-1">
            <button className=" text-xs text-nowrap  md:text-sm flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2 rounded-full  font-bold transition-all transform hover:scale-105 active:scale-95" onClick={() => setShowForm(true)}>
              Join Now <ArrowRight size={16} />
            </button>

            {/* <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button> */}
          </div>
        </div>

        {/* --- Mobile Menu --- */}
        {/* <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#0b0f1a] border-b border-white/10 p-6 flex flex-col items-center gap-6 md:hidden shadow-2xl"
            >
              <div className="text-center">
                <h2 className="text-2xl font-black tracking-widest text-white">VELOCITY</h2>
                <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-400 font-bold">
                  Corporate Training Center Pune
                </p>
              </div>
              <button className="w-full bg-emerald-500 text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2">
                Book Free Demo <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence> */}



      </nav >

      {showForm && (
        <RegistrationForm onClose={() => setShowForm(false)} />
      )}

    </>

  );
};

export default Navbar;