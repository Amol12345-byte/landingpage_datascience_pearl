import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User, Mail, Phone, Briefcase, MapPin,
    ChevronDown, Lock, Send, X, CheckCircle2, MessageCircle
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';


const SuccessView = ({ onClose }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
        >
            <div className="flex justify-center mb-6">
                <div className="relative">
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute -inset-4 bg-emerald-500/20 rounded-full blur-xl"
                    />
                </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                Thank you for registering for the <span className="text-emerald-400">LIVE Workshop!</span>
            </h2>

            <div className="bg-emerald-500/5 border border-dashed border-emerald-500/30 rounded-2xl p-6 mb-8">
                <p className="text-gray-300 leading-relaxed italic">
                    We are happy to have you join us! You will <span className="text-emerald-400 font-semibold">receive an email</span> with all the details and instructions you need to <span className="text-emerald-400 font-semibold">begin the program</span> at the email address you registered with.
                </p>
            </div>

            <div className="space-y-4">
                <p className="text-white font-medium text-lg">Join Our Exclusive Whatsapp Community</p>
                <a
                    href="https://chat.whatsapp.com/BDruipXb0kxLCnFCABbvfv"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-3 py-4 px-8 rounded-xl bg-[#25D366] text-white font-bold text-xl hover:bg-[#20ba5a] transition-all transform hover:scale-[1.02] shadow-[0_10px_30px_rgba(37,211,102,0.3)]"
                >
                    <MessageCircle fill="currentColor" />
                    Join WhatsApp Group
                </a>
            </div>

            <button
                onClick={onClose}
                className="mt-8 text-gray-500 hover:text-white text-sm transition-colors underline underline-offset-4"
            >
                Close Window
            </button>
        </motion.div>
    );
};

const RegistrationForm = ({ onClose }) => {
    const [loading, setLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        working: '',
        experience: '',
        city: ''
    });

    const indianStates = [
        "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana",
        "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
        "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
        "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi"
    ];

    const inputStyle = `
        w-full bg-[#0f172a]/50 border border-slate-700 rounded-xl py-3.5 pl-12 pr-4 
        text-white placeholder:text-gray-500 outline-none transition-all duration-300
        focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 focus:bg-[#0f172a]
        hover:border-slate-600
    `;

    const iconStyle = "absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-emerald-400 transition-colors duration-300";

    const validateForm = () => {
        if (formData.phone.length !== 10) {
            toast.error("Please enter a valid 10-digit phone number");
            return false;
        }
        if (!formData.email.includes("@")) {
            toast.error("Please enter a valid email address");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        const scriptUrl = "https://script.google.com/macros/s/AKfycbxnqzmJXzgcNDAPu6Rb2xlNaxSXWbxJBVv30d1f-wK7um_cif5VpI-NPjn8-trl_ryX/exec";

        try {
            // Using no-cors if you face CORS issues, or standard fetch
            await fetch(scriptUrl, {
                method: "POST",
                mode: 'no-cors',
                body: JSON.stringify(formData),
                headers: { "Content-Type": "application/json" }
            });

            toast.success("Registration Successful!");
            setIsSubmitted(true);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Toaster position="top-center" reverseOrder={false} />
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[101] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 overflow-y-auto"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    className="relative w-full max-w-lg bg-[#0b0f1a] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl my-auto overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Background Glow */}
                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[80px] rounded-full" />

                    {!isSubmitted && (
                        <button
                            onClick={onClose}
                            className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full z-10"
                        >
                            <X size={20} />
                        </button>
                    )}

                    <AnimatePresence mode="wait">
                        {!isSubmitted ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                            >
                                <div className="text-center mb-10">
                                    <h2 className="text-4xl font-black text-white mb-3">
                                        Almost <span className="text-emerald-400">done!</span>
                                    </h2>
                                    <p className="text-gray-400 font-medium">
                                        Join the <span className="text-emerald-400">Free Masterclass</span> today and unlock your future.
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Name */}
                                    <div className="relative group">
                                        <User size={18} className={iconStyle} />
                                        <input
                                            type="text"
                                            placeholder="Full Name"
                                            className={inputStyle}
                                            required
                                            value={formData.fullName}
                                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="relative group">
                                        <Mail size={18} className={iconStyle} />
                                        <input
                                            type="email"
                                            placeholder="Email ID"
                                            className={inputStyle}
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pr-3 border-r border-slate-700 group-focus-within:border-emerald-500/50 transition-colors">
                                            <img src="https://flagcdn.com/w20/in.png" className="w-4 rounded-sm" alt="IN" />
                                            <span className="text-gray-400 text-sm font-bold">+91</span>
                                        </div>
                                        <input
                                            type="tel"
                                            placeholder="Phone Number"
                                            maxLength={10}
                                            className="w-full bg-[#0f172a]/50 border border-slate-700 rounded-xl py-3.5 pl-24 pr-4 text-white placeholder:text-gray-500 outline-none transition-all focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 focus:bg-[#0f172a]"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })}
                                        />
                                    </div>
                                    <div className="relative group">
                                        <Briefcase size={18} className={iconStyle} />
                                        <select
                                            className={`${inputStyle} appearance-none cursor-pointer`}
                                            required
                                            value={formData.working}
                                            onChange={(e) => setFormData({ ...formData, working: e.target.value })}
                                        >
                                            <option value="">Working Status</option>
                                            <option>IT Professional (Data Science)</option>
                                            <option>Non-IT Professional</option>
                                            <option>Fresher</option>
                                            <option>Job Seeker</option>
                                            <option>Career Break</option>
                                            <option>Other</option>
                                        </select>
                                    </div>


                                    {/* Experience */}
                                    <div className="relative group">
                                        <Briefcase size={18} className={iconStyle} />
                                        <select
                                            className={`${inputStyle} appearance-none cursor-pointer`}
                                            required
                                            value={formData.experience}
                                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                        >
                                            <option value="">Experience</option>
                                            <option>1-2 Years</option>
                                            <option>3-5 Years</option>
                                            <option>6-8 Years</option>
                                            <option>Fresher</option>
                                            <option>Other</option>
                                        </select>
                                    </div>

                                    {/* City */}
                                    <div className="relative group">
                                        <MapPin size={18} className={iconStyle} />
                                        <input
                                            type="text"
                                            placeholder="City"
                                            className={inputStyle}
                                            required
                                            value={formData.city}
                                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full mt-6 py-4 rounded-xl bg-emerald-500 text-black font-black text-lg uppercase flex items-center justify-center gap-2 hover:bg-emerald-400 active:scale-95 transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                        ) : (
                                            <>Submit Now <Send size={18} /></>
                                        )}
                                    </button>

                                    <div className="flex items-center justify-center gap-2 pt-4 opacity-60">
                                        <Lock size={12} className="text-emerald-400" />
                                        <p className="text-[11px] text-gray-400 font-medium tracking-wide">Secure SSL Encryption • Privacy Guaranteed</p>
                                    </div>
                                </form>
                            </motion.div>
                        ) : (
                            <SuccessView onClose={onClose} />
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </>
    );
};

export default RegistrationForm;