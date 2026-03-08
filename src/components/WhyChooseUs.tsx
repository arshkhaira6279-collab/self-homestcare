"use client";

import { motion } from "framer-motion";
import { Home, Heart, Users, Award } from "lucide-react";

const reasons = [
    {
        title: "A home more than just a shelter",
        description: "Our care environment feels like home — warm, inviting, and built around your comfort.",
        icon: Home,
    },
    {
        title: "Extending comfort, love and warmth",
        description: "We provide care with genuine empathy, warmth, and unwavering dedication.",
        icon: Heart,
    },
    {
        title: "Accepting people from all backgrounds",
        description: "Inclusive, culturally respectful care for individuals from every walk of life.",
        icon: Users,
    },
    {
        title: "Committed to quality standards",
        description: "Dedicated to meeting the highest disability support standards and best practices.",
        icon: Award,
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 px-4 md:px-8 bg-slate-50">
            <div className="max-w-5xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-6xl font-black font-display text-center mb-16 tracking-tight text-slate-900 leading-tight"
                >
                    Why Choose <span className="text-primary italic">Us</span>
                </motion.h2>

                {/* 2×2 Grid — matching reference */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                    {reasons.map((reason, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08, duration: 0.5 }}
                            className="flex items-start gap-4"
                        >
                            <div className="w-12 h-12 bg-primary/8 rounded-xl flex items-center justify-center shrink-0 text-primary">
                                <reason.icon size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg md:text-xl font-black text-slate-900 mb-2 leading-tight">
                                    {reason.title}
                                </h3>
                                <p className="text-slate-600 text-sm md:text-base leading-relaxed font-bold">
                                    {reason.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
