"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Star,
  Users,
  Code,
  Lightbulb,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

const googleReviews = [
  {
    name: "Dakshayani Sangekar",
    date: "2 months ago",
    text: "I would like to express my sincere gratitude to Velocity for such an amazing learning experience. A special thanks to Rahul Kendre for his phenomenal guidance. He has an incredible ability to simplify complex topics.",
  },
  {
    name: "Koustubh",
    date: "2 months ago",
    text: "Joined to build a career in Data Science. I learned Python, ML, DL, Generative AI and Agentic AI. Special thanks to Rahul Kendre sir, he makes sure we understand how things are used in the real market.",
  },
  {
    name: "Madhu kamble",
    date: "2 months ago",
    text: "The mentoring approach is excellent and simplifies learning. I completed Python and Data Science training under the mentorship of Chetan Bangale sir.",
  },
  {
    name: "Sanskar Jangam",
    date: "2 months ago",
    text: "Great learning experience at Velocity. Especially because of Chetan Sir, I understood all Data Science concepts clearly and gained strong confidence.",
  },
  {
    name: "Tushar Dhake",
    date: "2 months ago",
    text: "Truly valuable learning experience. Chetan Bagale Sir was my mentor. Congratulations to me on my recent job switch! Velocity helped build my fundamentals.",
  },
  {
    name: "Jayesh Nilakh",
    date: "2 months ago",
    text: "Excellent experience. Completed Python, Data Science, Gen AI and Agentic AI. Training was well-structured and industry-oriented. Rahul Sir's teaching is very clear.",
  },
  {
    name: "Pooja Didake",
    date: "2 months ago",
    text: "Gained strong conceptual clarity in Python, OOPS, ML, DL, NLP, and GenAI. Velocity focuses on practical learning along with interview preparation.",
  },
  {
    name: "Prasad Waghmare",
    date: "2 months ago",
    text: "Helped me get back into IT after being away. The Data Science course by Rahul Kendre sir helped me rebuild confidence and learn industry-relevant tech like RAG.",
  },
  {
    name: "Neha Bajaj",
    date: "5 months ago",
    text: "Best training center. Outstanding experience that equipped me with practical skills. Umesh Sir's engaging teaching style and real-world approach is amazing.",
  },
  {
    name: "Aditi Shinde",
    date: "6 months ago",
    text: "Even though I am from a non-IT background, Ashish Sir made coding easy to understand. Received strong placement support from the team.",
  },
  {
    name: "Pradhumna Tiwari",
    date: "6 months ago",
    text: "Great place to learn. Due to them I was able to grab a job in a reputed company. Teaching methods are awesome with full guidance till placement.",
  },
  {
    name: "Mrunali Garud",
    date: "2 months ago",
    text: "Excellent 6-month journey. Special thanks to Rahul Kendre sir, an outstanding mentor who explains concepts from basics to advanced levels.",
  }
];

const curriculum = [
  { 
    title: " Python Programming & Advanced Concepts", 
    details: "• Programming Fundamentals • Data Types & Loops • Functions & Modules • OOP Concepts • File Handling • Generators & Decorators • Real-world Coding Practices" 
  },
  { 
    title: " Machine Learning Algorithms", 
    details: "• Regression • Classification • Clustering • Linear & Logistic Regression • Decision Trees • Random Forest • KNN • Practical Implementation" 
  },
  { 
    title: " Data Preprocessing & Feature Engineering", 
    details: "• Data Cleaning • Handling Missing Values • Outlier Detection • Encoding Techniques • Feature Scaling • Feature Selection • Model Performance Improvement" 
  },
  { 
    title: " Deep Learning (ANN, CNN, Optimization)", 
    details: "• Neural Networks • ANN & CNN Architectures • Activation Functions • Loss Functions • Adam & SGD Optimization • Real-world Problem Solving" 
  },
  { 
    title: " Natural Language Processing (NLP)", 
    details: "• Tokenization & Stemming • Lemmatization • TF-IDF & Word2Vec • Sentiment Analysis • Text Classification • NLP Applications" 
  },
  { 
    title: " Transformers & LLMs (BERT, GPT, RAG)", 
    details: "• Transformer Architecture • Attention Mechanisms • BERT & GPT • Retrieval-Augmented Generation (RAG) • Large Language Models" 
  },
  { 
    title: " Agentic AI Tools (LangChain, CrewAI, n8n)", 
    details: "• AI Agents Building • Framework Orchestration • Automation Workflows • Autonomous AI Systems • CrewAI & n8n integration" 
  },
  { 
    title: "SQL & MongoDB", 
    details: "• SQL Queries & Joins • Data Manipulation • NoSQL Fundamentals • MongoDB for Real-world Datasets • Database Schema Design" 
  },
  { 
    title: "AWS Deployment & Flask API Development", 
    details: "• AWS EC2 & S3 Deployment • Flask API Creation • Production-ready Models • Model Deployment Strategies" 
  },
  { 
    title: "Data Analysis (NumPy, Pandas, Visualization)", 
    details: "• NumPy & Pandas • Matplotlib & Seaborn • Plotly Visualizations • Data Insights • Effective Data Presentation" 
  },
];

const ReviewMarquee = ({ reviews, reverse = false }) => {
  const extendedReviews = [...reviews, ...reviews, ...reviews];

  return (
    <div className="relative flex overflow-hidden group py-2">
      <div className="absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#030712] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#030712] to-transparent pointer-events-none" />

      <motion.div
        animate={{
          x: reverse ? ["-50%", "0%"] : ["0%", "-50%"],
        }}
        transition={{
          duration: 40,
          ease: "linear",
          repeat: Infinity,
        }}
        whileHover={{ animationPlayState: "paused" }}
        className="flex gap-6 whitespace-nowrap"
      >
        {extendedReviews.map((rev, idx) => (
          <div
            key={idx}
            className="w-[380px] flex-shrink-0 bg-white/[0.03] border border-white/10 p-6 rounded-2xl backdrop-blur-md hover:bg-white/[0.06] hover:border-emerald-500/30 transition-all duration-300"
          >
            <div className="flex items-center gap-1 text-yellow-500 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-300 text-sm whitespace-normal leading-relaxed mb-6 min-h-[80px]">
              "{rev.text}"
            </p>
            <div className="flex items-center gap-3 border-t border-white/5 pt-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-800/20 flex items-center justify-center text-emerald-400 font-bold text-sm border border-emerald-500/20">
                {rev.name[0]}
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm leading-tight">{rev.name}</h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider mt-1">{rev.date}</p>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default function WorkshopDeepDive() {
  const [openAccordion, setOpenAccordion] = useState(0);

  return (
    <div className="min-h-screen bg-[#030712] text-white font-sans selection:bg-emerald-500/30">
      {/* Background Pattern */}
      <div
        className="fixed inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>

      <div className="relative z-10">
        {/* --- SECTION: Who should take this --- */}
        <section className="py-15 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">
              Who should take this <span className="text-emerald-500">Course?</span>
            </h2>
            <p className="text-gray-400 text-sm">Designed for everyone from beginners to professionals.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { title: "Freshers", icon: <Users />, list: ["Any Graduate", "Final Year Students"] },
              { title: "Tech Pros", icon: <Code />, list: ["Software Devs", "IT Support"] },
              { title: "Switchers", icon: <TrendingUp />, list: ["Non-IT to Data Science", "Sales/Ops"] },
              { title: "Founders", icon: <Lightbulb />, list: ["Startup Leaders", "Product Managers"] },
              { title: "AI Lovers", icon: <Star />, list: ["Self-learners", "Tech Enthusiasts"] },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-emerald-500/[0.05] hover:border-emerald-500/20 transition-all group"
              >
                <div className="text-emerald-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="font-bold text-lg mb-3 text-white/90">{item.title}</h3>
                <ul className="text-sm text-gray-500 space-y-2">
                  {item.list.map((l, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 size={12} className="text-emerald-600" /> {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* --- SECTION: PROFESSIONAL SCROLLING REVIEWS --- */}
        <section className="py-2 bg-[#030712] border-y border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 mb-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-widest mb-3">
                  <span className="flex h-1 w-1 rounded-full bg-emerald-500 animate-pulse"></span>
                  Real Impact
                </div>
                <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                  Success stories from <br />
                  our <span className="text-emerald-500 underline decoration-emerald-500/20 underline-offset-8">Alumni</span>
                </h2>
              </div>
              <div className="bg-white/[0.03] backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-3xl font-black">4.8</span>
                  <div className="flex text-yellow-500">
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                  </div>
                </div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                  Official Google Reviews
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <ReviewMarquee reviews={googleReviews.slice(0, 6)} />
            <ReviewMarquee reviews={googleReviews.slice(6, 12)} reverse={true} />
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm font-medium">
              Join <span className="text-white">2,500+</span> successful alumni working in top tech companies.
            </p>
          </div>
        </section>

        {/* --- SECTION: Syllabus --- */}
        <section className="py-20 max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-emerald-500 font-mono text-sm uppercase tracking-[0.3em]">Learning Path</span>
            <h2 className="text-2xl md:text-3xl font-extrabold mt-4 tracking-tight">Industry Ready Syllabus</h2>
          </div>
          <div className="space-y-4">
            {curriculum.map((item, idx) => (
              <div
                key={idx}
                className={`border rounded-2xl transition-all duration-300 ${openAccordion === idx
                    ? "bg-white/[0.05] border-emerald-500/30"
                    : "bg-white/[0.02] border-white/10"
                  }`}
              >
                <button
                  onClick={() => setOpenAccordion(openAccordion === idx ? -1 : idx)}
                  className="w-full p-6 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-6">
                    <span className={`text-sm font-mono transition-colors ${openAccordion === idx ? "text-emerald-500" : "text-gray-600"}`}>
                      {idx < 9 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <h3 className="text-lg font-bold tracking-wide text-left">{item.title}</h3>
                  </div>
                  <div
                    className={`p-2 rounded-full transition-all duration-300 ${openAccordion === idx ? "bg-emerald-500 text-black rotate-180" : "bg-white/5 text-gray-400 group-hover:bg-white/10"
                      }`}
                  >
                    <ChevronDown size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {openAccordion === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-8 ml-14 text-gray-400 text-base leading-relaxed border-t border-white/5 pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {item.details.split("•").filter(t => t.trim() !== "").map((point, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500/50 flex-shrink-0" />
                              <span>{point.trim()}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}