"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
    ChevronLeft,
    ChevronRight,
    BadgeCheck,
    ExternalLink,
    TrendingUp,
    Building2
} from "lucide-react";

const offerLetters = [
    {
        id: 1,
        image: "/offerletter1.png",
        company: "MITRATECH",
        package: "8.8 LPA",
        designation: "Data Scientist"
    },
    {
        id: 2,
        image: "/offerletter2.png",
        company: "Collabera",
        package: "45.0 LPA",
        designation: "Senior AI Engineer"
    },
    {
        id: 3,
        image: "/offerletter3.png",
        company: "IBM",
        package: "18 LPA",
        designation: "Senior Data Engineer"
    },
    {
        id: 4,
        image: "/offerletter4.png",
        company: "Intellinum",
        package: "7.2 LPA",
        designation: "Software Engineer II - Technology"
    },
    {
        id: 5,
        image: "/offerletter5.png",
        company: "TATA Consultancy Services",
        package: "3.4 LPA",
        designation: "Assistant System Engineer-Trainee"
    },
    {
        id: 6,
        image: "/offerletter6.png",
        company: "LTIMindtree",
        package: "18.0 LPA",
        designation: "Data Scientist"
    },
    {
        id: 7,
        image: "/offerletter7.png",
        company: "Cognizant",
        package: "18.2 LPA",
        designation: "Sr. Associate - Projects"
    },
    {
        id: 8,
        image: "/offerletter8.png",
        company: "EY Global Delivery Services India LLP",
        package: "17 LPA",
        designation: "Assistant Manager",
    }
];

// Double the letters for a seamless infinite loop
const duplicatedLetters = [...offerLetters, ...offerLetters];

const OfferLetterShowcase = () => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <section className="py-10 bg-[#030712] relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-900/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header Section */}
                <div className="mb-5 flex flex-col md:flex-row justify-between items-end gap-8">
                    <div className="max-w-2xl">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="flex items-center gap-2 text-emerald-500 font-mono text-xs uppercase tracking-[0.3em]"
                        >
                            <TrendingUp size={16} />
                            <span>Placement Records</span>
                        </motion.div>
                        <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                            Our Students <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">Get Hired</span>
                        </h2>
                        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                            Real results speak louder than words. Browse through the official offer letters of our alumni placed at top global firms.
                        </p>
                    </div>
                </div>

                {/* Infinite Scroll Container */}
                <div className="relative w-full overflow-hidden">
                    {/* Gradient Overlays for smooth fade effect at edges */}
                    <div className="absolute left-0 top-0 bottom-0 w-20 z-20 bg-gradient-to-r from-[#030712] to-transparent hidden md:block" />
                    <div className="absolute right-0 top-0 bottom-0 w-20 z-20 bg-gradient-to-l from-[#030712] to-transparent hidden md:block" />

                    <motion.div
                        className="flex gap-6 py-4"
                        animate={{
                            x: ["0%", "-50%"],
                        }}
                        transition={{
                            duration: 40, // Adjust speed here (higher = slower)
                            ease: "linear",
                            repeat: Infinity,
                        }}
                        whileHover={{ animationPlayState: "paused" }} // Stops scrolling on hover
                        style={{ width: "max-content" }}
                    >
                        {duplicatedLetters.map((offer, index) => (
                            <div
                                key={`${offer.id}-${index}`}
                                className="flex-shrink-0 w-[280px] md:w-[350px] group"
                            >
                                <div className="bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden backdrop-blur-md group-hover:border-emerald-500/40 shadow-2xl transition-all duration-300">

                                    {/* Image Section */}
                                    <div className="relative aspect-[3/4] overflow-hidden bg-gray-900/50 p-4">
                                        <div className="w-full h-full rounded-2xl overflow-hidden border border-white/5 relative">
                                            <img
                                                src={offer.image}
                                                alt={offer.company}
                                                className="w-full h-full object-contain bg-white"
                                            />
                                        </div>

                                        {/* LPA Badge */}
                                        <div className="absolute top-8 right-8 bg-emerald-500 font-black px-2 py-1 rounded-xl text-sm shadow-lg shadow-emerald-500/20 transform rotate-3 group-hover:rotate-0 transition-transform text-white">
                                            {offer.package}
                                        </div>

                                        {/* Verified Sticker */}
                                        <div className="absolute bottom-8 left-8 flex items-center gap-2 bg-black/60 backdrop-blur-xl px-3 py-1 rounded-full border border-white/10">
                                            <BadgeCheck size={14} className="text-emerald-400" />
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white">Verified</span>
                                        </div>
                                    </div>

                                    {/* Info Section */}
                                    <div className="px-8 pb-8 pt-2">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex-1 mr-2">
                                                <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">
                                                    {offer.company}
                                                </h3>
                                                <p className="text-gray-500 text-xs font-medium mt-1 line-clamp-1">{offer.designation}</p>
                                            </div>
                                            <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 group-hover:bg-emerald-500/10 transition-colors shrink-0">
                                                <Building2 size={18} className="text-gray-400 group-hover:text-emerald-400" />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-white/5 pt-4">
                                            <span className="text-[10px] font-bold text-gray-500 tracking-wider uppercase">
                                                Hired Successfully
                                            </span>
                                            <motion.button
                                                whileHover={{ scale: 1.1 }}
                                                onClick={() => setSelectedImage(offer.image)}
                                                className="text-emerald-500 p-2 hover:bg-emerald-500/10 rounded-lg transition-all"
                                            >
                                                <ExternalLink size={18} />
                                            </motion.button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Bottom Social Proof */}
                <div className="flex flex-col items-center gap-6 mt-10">
                    <div className="h-[1px] w-full max-w-md bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <p className="text-gray-500 text-sm font-medium flex items-center gap-3">
                        <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        Explore thousands of success stories. You could be the next one!
                    </p>
                </div>
            </div>

            {/* Full Screen Image Modal */}
            {selectedImage && (
                <div 
                    className="fixed inset-0 z-[999] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 text-white hover:text-emerald-500 transition-colors z-[1000]"
                    >
                        <span className="text-4xl font-light">✕</span>
                    </button>

                    <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img
                            src={selectedImage}
                            alt="Offer Letter"
                            className="w-full h-full object-contain mx-auto"
                        />
                    </motion.div>
                </div>
            )}

            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
};

export default OfferLetterShowcase;