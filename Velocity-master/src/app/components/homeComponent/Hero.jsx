"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Armchair, CheckCircle2, Star, Users, ArrowRight } from "lucide-react";
import RegistrationForm from "./RegistrationForm";

export default function HeroSection() {
  const [ShowForm, setShowForm] = useState(false);

  return (
    <section className="relative min-h-screen bg-[#030712] text-white flex flex-col items-center pt-20 pb-10 px-6 overflow-hidden font-sans">

      {/* --- Background Elements --- */}
      <div
        className="absolute inset-0 z-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[100%] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full z-0" />
      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-emerald-900/10 blur-[100px] rounded-full z-0" />

      <div className="relative z-10 max-w-6xl w-full flex flex-col items-center text-center">

        {/* --- Top Badge --- */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md text-emerald-400 text-[11px] mt-4 md:text-[9px] font-semibold px-2 py-1 rounded-full mb-3 shadow-xl shadow-emerald-900/10"
        >
          <Star size={10} fill="currentColor" />
          India’s No.1 Corporate IT Training Institute
        </motion.div>

        {/* --- Main Heading --- */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] mb-4"
        >
          Become a <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Data Scientist</span> <br className="hidden md:block" />
          in Just 5.5 Months
          <span className="block text-xl md:text-2xl font-medium mt-3 text-gray-300">
            Even if You’re a <span className="text-emerald-400 border-b-2 border-emerald-400/30">Fresher!</span>
          </span>
        </motion.h1>

        {/* --- Subtext --- */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-base md:text-md max-w-3xl leading-relaxed mb-10"
        >
          Master AI, Machine Learning, and Generative AI. Gain hands-on corporate experience with 100% placement assistance from industry veterans.
        </motion.p>

        {/* --- Hero Image Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative w-full max-w-4xl mb-16 group"
        >
          {/* Glass Card Container */}
          <div className="relative z-10 bg-gradient-to-b from-white/10 to-transparent p-1.5 rounded-[2rem] border border-white/10 shadow-2xl overflow-hidden">
            <div className="bg-[#0b0f1a] rounded-[1.7rem] overflow-hidden relative">
              <img
                src="https://images.openai.com/static-rsc-4/IgwDaJFG_0g8QFGffg7jZZv1ZI39C82apNrkDs1myx1PvUbZp5Zdc2nO_tSKw9xq9ThyEzMJijtloS7xucz7CRB5o2a961Sox0ymAuiNpsKJgVqmc1dfPhnY5ZvBEXcwunSmX4QBBYe1zSCDl2Pj3AHYzfEuiFcqYzKbsgE5pWe7Mi9GRVc6Iy78Q-P5Y5WH?purpose=fullsize"
                alt="Data Science Dashboard"
                className="w-full h-[300px] md:h-[450px] object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Badges */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute -top-6 -right-4 md:-right-10 z-20 bg-[#1e293b]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl hidden md:flex items-center gap-3"
          >
            <div className="bg-emerald-500 p-2 rounded-lg">
              <CheckCircle2 size={20} className="text-black" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Placement</p>
              <p className="text-sm font-bold tracking-tight text-white">100% Guaranteed</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute -bottom-6 -left-4 md:-left-10 z-20 bg-[#1e293b]/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl hidden md:flex items-center gap-3"
          >
            <div className="bg-emerald-500 p-2 rounded-lg">
              <Users size={20} className="text-black" />
            </div>
            <div className="text-left">
              <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Alumni</p>
              <p className="text-sm font-bold tracking-tight text-white">5000+ Placed</p>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Main CTA --- */}
        <motion.button
          whileHover={{ scale: 1.05, shadow: "0 0 50px rgba(52,211,153,0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="group relative w-full max-w-md py-4 bg-emerald-400 text-black font-black text-xl rounded-2xl transition-all overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-2" onClick={() => setShowForm(true)}>
            Book Free Demo Class <ArrowRight size={20} />
          </span>
          <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white/40 opacity-40 group-hover:animate-shine" />
        </motion.button>

        {/* --- Info Footer Section --- */}
        {/* <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-12 border-t border-white/10"> */}

        {/* Seats Availability */}
        {/* <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                  Limited Seats Available
                </p>
            </div>
            <p className="text-sm text-gray-500 font-medium">Only 20 seats per batch. Next batch starting soon!</p>
            <div className="flex gap-2">
              {[...Array(10)].map((_, i) => (
                <Armchair
                  key={i}
                  size={18}
                  className={i < 4 ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "text-gray-800"}
                />
              ))}
            </div>
          </div> */}

        {/* Pricing Info */}
        {/* <div className="flex flex-wrap justify-center md:justify-end gap-12">
            <div className="text-center md:text-right">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">
                Total Investment
              </p>
              <p className="text-2xl md:text-3xl font-bold text-gray-300">
                ₹56,000
              </p>
            </div>
            <div className="relative pl-8 border-l border-emerald-500/30 text-center md:text-right">
              <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest mb-2">
                Easy Installments
              </p>
              <div className="flex items-baseline gap-1">
                <p className="text-3xl md:text-4xl font-black text-white">
                  28k <span className="text-emerald-400 text-xl">+</span> 28k
                </p>
              </div>
            </div>
          </div> */}
        {/* 
        </div> */}
      </div>

      {ShowForm && (
        <RegistrationForm onClose={() => setShowForm(false)} />
      )}
      
      <style jsx global>{`
        @keyframes shine {
          100% {
            left: 125%;
          }
        }
        .animate-shine {
          animation: shine 0.8s underline;
        }
      `}</style>
    </section>
  );
}