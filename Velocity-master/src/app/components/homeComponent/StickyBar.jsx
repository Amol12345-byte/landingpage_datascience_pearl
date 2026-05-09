"use client";
import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import RegistrationForm from "./RegistrationForm";

export default function StickyBar() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-4">
        {/* Main Container with Glassmorphism */}
        <div className="max-w-6xl mx-auto backdrop-blur-xl bg-black/60 border border-white/10 shadow-2xl rounded-2xl overflow-hidden">
          <div className="px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Left Side: Info */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-emerald-400 text-[10px] uppercase tracking-widest font-bold">
                  Admission Open • 2026 Batch
                </span>
              </div>
              <h3 className="text-white text-lg font-medium leading-tight">
                Master Data Science & AI <span className="text-gray-400 font-normal">| Industry-Ready Program</span>
              </h3>
            </div>

            {/* Right Side: Button */}
            <div className="flex items-center gap-6">
              <div className="hidden lg:flex flex-col items-end text-right">
                <span className="text-white text-sm font-semibold">Limited Seats Left</span>
                <span className="text-gray-500 text-[11px]">Batch starts very soon</span>
              </div>

              <button
                onClick={() => setShowForm(true)}
                className="group relative px-8 py-3 rounded-xl bg-emerald-500 text-black font-bold text-sm transition-all duration-300 hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] active:scale-95 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Enroll Now
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Form Popup Logic */}
      <AnimatePresence>
        {showForm && (
          <RegistrationForm onClose={() => setShowForm(false)} />
        )}
      </AnimatePresence>
    </>
  );
}