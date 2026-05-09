"use client";
import React from "react";
import { motion } from "framer-motion";
import { Newspaper, Clock, ExternalLink } from "lucide-react";

const NEWS_DATA = [
  {
    source: "Industry Report",
    title: "Data Science roles expected to grow by 35% through 2030",
    desc: "The demand for skilled data scientists is outstripping supply as companies move towards AI-driven decision making.",
    time: "Latest Trend",
    logo: "D",
  },
  {
    source: "Employment News",
    title: "Generative AI Skills now command 20% higher salary premiums",
    desc: "Professionals with expertise in LLMs and RAG architecture are seeing unprecedented salary hikes in the Indian market.",
    time: "Trending",
    logo: "G",
  },
  {
    source: "MNC Outlook",
    title: "Accenture & TCS announce massive hiring for AI & Data roles",
    desc: "Major service based companies are restructuring their workforce to focus on AI-first projects and cloud intelligence.",
    time: "Market Update",
    logo: "M",
  },
  {
    source: "VCTC Placement",
    title: "Velocity student secures ₹45 LPA package at Top Product Firm",
    desc: "Our practical project-based training continues to help freshers crack high-paying roles in premium tech companies.",
    time: "Success Story",
    logo: "V",
  },
  {
    source: "Tech Review",
    title: "Python remains the #1 language for Data Science & AI",
    desc: "With the rise of Agentic AI, Python's ecosystem continues to dominate the software and data industry worldwide.",
    time: "Insights",
    logo: "P",
  },
];

const NewsCard = ({ item }) => (
  <div className="flex-shrink-0 w-[320px] md:w-[400px] bg-[#0a0f1a] border border-white/5 p-6 rounded-2xl hover:border-emerald-500/30 transition-all duration-300 group">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-emerald-500/10 rounded flex items-center justify-center text-[10px] font-bold text-emerald-400 border border-emerald-500/20">
          {item.logo}
        </div>
        <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">
          {item.source}
        </span>
      </div>
      <ExternalLink size={14} className="text-gray-600 group-hover:text-emerald-400 transition-colors" />
    </div>
    <h3 className="text-white font-bold text-lg mb-3 leading-snug group-hover:text-emerald-50 text-wrap">
      {item.title}
    </h3>
    <p className="text-gray-500 text-sm mb-4 line-clamp-3 leading-relaxed">
      {item.desc}
    </p>
    <div className="flex items-center gap-2 text-gray-600 text-[10px] font-bold uppercase tracking-tighter">
      <Clock size={12} />
      {item.time}
    </div>
  </div>
);

const MarqueeRow = ({ items, direction = "left" }) => {
  const scrollX = direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"];
  return (
    <div className="flex overflow-hidden py-4 mask-fade">
      <motion.div
        animate={{ x: scrollX }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="flex gap-6 flex-nowrap"
      >
        {[...items, ...items].map((item, index) => (
          <NewsCard key={index} item={item} />
        ))}
      </motion.div>
    </div>
  );
};

export default function AITrends() {
  return (
    <section className="bg-[#030712] py-1 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent" />
      <div className="max-w-7xl mx-auto px-6  relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <p className=" text-emerald-500 font-black uppercase tracking-[0.3em] text-[10px] mb-4 flex items-center gap-2">
            <span className=" w-8 h-[2px] bg-emerald-500" /> Career Growth
          </p>  
          <h2 className=" text-2xl md:text-3xl lg:text-4xl font-black text-white tracking-tighter">
            Data Science is <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-700">
              the future
            </span>
          </h2>
        </motion.div>
      </div>
      <div className="space-y-6 relative">
        <MarqueeRow items={NEWS_DATA} direction="left" />
        <MarqueeRow items={[...NEWS_DATA].reverse()} direction="right" />
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#030712] to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#030712] to-transparent z-20 pointer-events-none" />
      </div>
    </section>
  );
}