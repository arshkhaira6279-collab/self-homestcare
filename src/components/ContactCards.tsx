"use client";

import React from "react";
import { motion } from "framer-motion";

const ContactCards = () => {
    return (
        <section className="py-16 md:py-20 px-4 md:px-8 bg-slate-50">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-black font-display text-center mb-10 md:mb-14 tracking-tight text-slate-900 leading-tight"
                >
                    Contact <span className="text-primary italic">Us</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
                >
                    {/* Map — Left */}
                    <div className="rounded-xl overflow-hidden h-72 md:h-full min-h-[300px]">
                        <iframe
                            title="Safe Homenest Care Location - Perth"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424146.10282671!2d115.8605!3d-31.9505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32966cd1ecfc39%3A0x504f930a4221dd0!2sPerth%20WA%2C%20Australia!5e0!3m2!1sen!2sin!4v1709500000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>

                    {/* Form — Right */}
                    <div className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full bg-white border border-slate-200 px-5 py-3.5 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        />
                        <input
                            type="tel"
                            placeholder="Mobile Number"
                            className="w-full bg-white border border-slate-200 px-5 py-3.5 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        />
                        <input
                            type="email"
                            placeholder="Email ID"
                            className="w-full bg-white border border-slate-200 px-5 py-3.5 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
                        />
                        <textarea
                            placeholder="Message"
                            rows={4}
                            className="w-full bg-white border border-slate-200 px-5 py-3.5 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                        />
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full sm:w-auto px-10 py-3.5 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-primary transition-colors"
                        >
                            Submit
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactCards;
