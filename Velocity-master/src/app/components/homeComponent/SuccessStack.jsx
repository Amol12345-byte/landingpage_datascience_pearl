"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Target,
  Users,
  FlaskConical,
  Briefcase,
  TrendingUp,
  MessageSquare,
  Award,
  CheckCircle2
} from "lucide-react";

const whyJoinData = [
  {
    title: "Industry-Focused Practical Training",
    desc: "Learn real-world skills, not just theory. Our training is based on actual company projects and current IT industry requirements.",
    icon: <Target className="text-emerald-500" size={32} />, // Increased icon size
  },
  {
    title: "Trainers with Real Experience",
    desc: "Get trained by working professionals from top IT companies who bring practical insights, not just textbook knowledge.",
    icon: <Users className="text-emerald-500" size={32} />, // Increased icon size
  },
  {
    title: "Hands-On Live Projects",
    desc: "Work on real-time projects to build strong practical experience and boost your resume.",
    icon: <FlaskConical className="text-emerald-500" size={32} />, // Increased icon size
  },
  {
    title: "100% Placement Assistance",
    desc: "Dedicated support including Resume building, Mock interviews, HR preparation, and Job referrals.",
    icon: <Briefcase className="text-emerald-500" size={32} />, // Increased icon size
    bullets: ["Resume building", "Mock interviews", "HR preparation", "Job referrals"]
  },
  {
    title: "Career-Oriented Curriculum",
    desc: "Courses designed for market demand: Data Science, Full Stack, Software Testing, Salesforce, and Cyber Security.",
    icon: <TrendingUp className="text-emerald-500" size={32} />, // Increased icon size
    bullets: ["Data Science", "Full Stack Dev", "Software Testing", "Salesforce", "Cyber Security"]
  },
  {
    title: "Daily Doubt Solving Support",
    desc: "Get continuous support through live sessions, WhatsApp groups, and direct mentor guidance.",
    icon: <MessageSquare className="text-emerald-500" size={32} />, // Increased icon size
  },
  {
    title: "Certification + Interview Prep",
    desc: "Receive course completion certificate plus complete interview preparation support to crack top MNCs.",
    icon: <Award className="text-emerald-500" size={32} />, // Increased icon size
  },
];

const tools = [
  { name: "Python", img: "/py.jfif" },
  { name: "Pandas", img: "/pandas.png" },
  { name: "NumPy", img: "/numpy.png" },
  { name: "MySQL", img: "/mysql.png" },
  { name: "AWS", img: "/aws.png" },
  { name: "Docker", img: "/docker.png" },
  { name: "Jira", img: "/jira.png" },
  { name: "GitHub", img: "/github.jfif" },
  { name: "Anaconda", img: "/anconda.jfif" },
  { name: "PyTorch", img: "/pytorch.png" },
  { name: "TensorFlow", img: "/tenserflow.png" },
  { name: "Tableau", img: "/tableau.png" },
];

const faqs = [
  {
    q: "Is graduation mandatory for this course?",
    a: "Yes, graduation is mandatory for the placement support program as most hiring MNCs require a completed degree."
  },
  {
    q: "What is the total duration of the course?",
    a: "The program is 5.5 months of intensive corporate-level training covering everything from basics to advanced AI."
  },
  {
    q: "Do you provide placement support?",
    a: "Yes, we provide placement support until you get a job, including resume building, LinkedIn optimization, and daily mock interviews."
  },
  {
    q: "Can a fresher join this course?",
    a: "Absolutely. The course is designed to take students from ground zero to corporate-ready roles through practical projects."
  },
];

export default function SuccessStack() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="relative bg-[#030712] text-white py-12 md:py-20 overflow-hidden font-sans">
      {/* Subtle Grid Background */}
      <div
        className="absolute inset-0 z-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "45px 45px",
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6">

        {/* --- SECTION: Why Join Velocity --- */}
        <div className="mb-20 md:mb-32">
          <div className="text-center md:text-left mb-10 md:mb-16">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-[10px] md:text-[11px] font-black tracking-[0.3em] text-emerald-500 uppercase border border-emerald-500/20 px-4 py-1.5 rounded-full bg-emerald-500/5 inline-block"
            >
              The Velocity Advantage
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-extrabold mt-6 tracking-tight leading-tight"
            >
              Why Join <span className="text-emerald-500">Velocity!</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyJoinData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`p-6 md:p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-emerald-500/30 hover:bg-white/[0.04] transition-all duration-500 group relative overflow-hidden ${i === 6 ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
              >
                {/* Decorative background glow on hover */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-emerald-500/5 blur-3xl group-hover:bg-emerald-500/10 transition-all" />

                <div className="mb-6 p-4 w-fit rounded-2xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-black transition-all duration-500">
                  {/* Icons are now larger (size 32) and wrapped in responsive padding */}
                  {item.icon}
                </div>

                <h3 className="text-xl md:text-2xl font-bold mb-4 text-white/90 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                  {item.desc}
                </p>

                {item.bullets && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-white/5">
                    {item.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-[12px] md:text-sm font-medium text-gray-400">
                        <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                        {bullet}
                      </div>
                    ))}
                  </div>
                )}

                {/* Special layout for the last full-width card */}
                {i === 6 && (
                  <div className="absolute right-8 bottom-8 hidden lg:block opacity-10 group-hover:opacity-20 transition-opacity">
                    <Award size={140} className="text-emerald-500" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- SECTION: Tools --- */}
        <div className="mb-20 md:mb-32">
          <div className="text-center mb-12 md:mb-20">
            <span className="text-[10px] md:text-[11px] font-bold tracking-[0.3em] text-emerald-500 uppercase">
              Skill Stack
            </span>
            <h2 className="text-2xl md:text-4xl font-bold mt-4 tracking-tight">
              Industry Tools You'll <span className="text-emerald-500">Master</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-y-10 md:gap-y-16 gap-x-4 items-center">
            {tools.map((tool, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="flex flex-col items-center gap-4 group"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-emerald-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img
                    src={tool.img}
                    alt={tool.name}
                    className="relative rounded-xl w-22 h-16  md:w-16 md:h-16 object-contain grayscale group-hover:grayscale-0 transition-all duration-500"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                </div>
                <span className="text-[9px] md:text-[10px] font-bold text-gray-500 group-hover:text-emerald-500 uppercase tracking-[0.15em] md:tracking-[0.2em] transition-colors text-center">
                  {tool.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- SECTION: FAQs --- */}
        <div className="max-w-3xl mx-auto pb-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
              Frequently Asked <span className="text-emerald-500">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`transition-all duration-300 rounded-2xl border ${openFaq === idx ? "bg-white/[0.05] border-emerald-500/30" : "bg-transparent border-white/5"
                  }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full p-5 md:p-6 flex items-center justify-between text-left group"
                >
                  <span className={`text-sm md:text-base font-semibold pr-4 transition-colors ${openFaq === idx ? "text-emerald-400" : "text-gray-300 group-hover:text-white"
                    }`}
                  >
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-full transition-all duration-300 flex-shrink-0 ${openFaq === idx ? "bg-emerald-500 text-black rotate-180" : "bg-white/5 text-gray-500"
                    }`}>
                    <ChevronDown size={18} />
                  </div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 md:px-6 pb-6 text-gray-400 text-xs md:text-sm leading-relaxed border-t border-white/5 pt-5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}