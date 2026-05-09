"use client";
import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { Users, Briefcase, ShieldCheck, Trophy } from "lucide-react";

// --- Sub-component for Animated Numbers ---
const Counter = ({ value, delay }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Handle strings like "2500+", "10LPA+", etc.
  const numericValue = parseFloat(value.replace(/[^\d.]/g, ''));
  const suffix = value.replace(/[0-9.]/g, "");
  const decimals = value.includes(".") ? 1 : 0;

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    return latest.toFixed(decimals) + suffix;
  });

  useEffect(() => {
    if (isInView) {
      animate(count, numericValue, {
        duration: 2,
        delay: delay,
        ease: [0.16, 1, 0.3, 1],
      });
    }
  }, [isInView, count, numericValue, delay]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
};

const STATS = [
  {
    icon: <Users className="w-7 h-7" />,
    value: "5000+",
    label: "Students Placed",
    delay: 0.1,
  },
  {
    icon: <Briefcase className="w-7 h-7" />,
    value: "10LPA+",
    label: "Average Package",
    delay: 0.2,
  },
  {
    icon: <Trophy className="w-7 h-7" />,
    value: "1Cr",
    label: "Highest Package",
    delay: 0.3,
  },
];

const BRANDS = [
  { name: "Accenture", src: "/accenture.png" },
  { name: "TCS", src: "/tcs.png" },
  { name: "Infosys", src: "/infosys.png" },
  { name: "Cognizant", src: "/cog.png" },
  { name: "Barclays", src: "/bar.png" },
  { name: "HSBC", src: "/hsbc.png" },
];

export default function SocialProof() {
  return (
    <section className="relative bg-[#030712] py-10 px-6 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* --- Top Section: Organizers --- */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-8 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full"
          >
            <ShieldCheck size={14} className="text-emerald-400" />
            <span className="text-gray-400 text-[10px] md:text-xs uppercase tracking-[0.25em] font-bold">
              India’s No.1 Corporate Training Center
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
          >
            <div className="flex items-center gap-3 group cursor-default">
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center font-black text-black text-xl group-hover:rotate-6 transition-transform">
                V
              </div>
              <span className="text-white font-extrabold text-2xl tracking-tighter">
                Velocity Corporate Training
              </span>
            </div>
          </motion.div>
        </div>

        {/* --- Middle Section: Impact Stats --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-28">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: stat.delay, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group bg-[#0a0f1a]/50 backdrop-blur-sm border border-white/5 hover:border-emerald-500/30 p-10 rounded-[2.5rem] transition-all duration-300"
            >
              <div className="w-10 h-10 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-black transition-colors duration-500">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-black text-white mb-3 tracking-tighter leading-none">
                <Counter value={stat.value} delay={stat.delay} />
              </h3>
              <p className="text-gray-500 font-semibold uppercase tracking-widest text-xs">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* --- Bottom Section: Professional Brand Logos --- */}
        <div className="pt-1 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left">
              <h4 className="text-gray-600 font-bold uppercase tracking-[0.2em] text-[10px] mb-3">
                Placement Partners
              </h4>
              <p className="text-white/80 font-bold text-xl">
                Where Our Students Get Hired
              </p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6">
              {BRANDS.map((brand, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 p-4 rounded-xl w-[120px] h-[80px] md:w-[110px] md:h-[90px] flex items-center justify-center overflow-hidden border border-white/5 group hover:border-emerald-500/20 transition-all duration-300"
                >
                  <img
                    src={brand.src}
                    alt={brand.name}
                    className="w-full h-full object-contain rounded-lgIndustry Tools You'll Master transition-all duration-500"
                    onError={(e) => {
                      // Fallback to text if SVG/Image not found
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement.innerHTML = `<span class="text-[10px] font-bold text-gray-500 uppercase">${brand.name}</span>`;
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 