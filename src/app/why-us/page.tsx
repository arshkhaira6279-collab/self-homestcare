"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    CheckCircle2,
    ShieldCheck,
    UserCheck,
    MessageSquare,
    RefreshCw,
    Heart,
    Star,
    Shield
} from "lucide-react";

const features = [
    {
        title: "Person-Centred & Goal-Oriented",
        description: "We work collaboratively with you and your support network to ensure supports align with your unique goals. Every plan is tailored, measurable, and outcomes-focused.",
        icon: UserCheck
    },
    {
        title: "Safety & Trust First",
        description: "Your wellbeing is our priority. We follow strict safety, compliance, and safeguarding standards to ensure peace of mind for you and your loved ones.",
        icon: ShieldCheck
    },
    {
        title: "Qualified Support Team",
        description: "Our staff undergo rigorous screening, including worker checks and ongoing professional development, ensuring high-quality care that respects your rights.",
        icon: Star
    },
    {
        title: "Transparent Communication",
        description: "Clear service agreements, transparent pricing, and consistent communication. You'll always know what's happening and why.",
        icon: MessageSquare
    }
];

const commitments = [
    "NDIS Worker Screening Checks",
    "Tailored & Measurable Support Plans",
    "Incident Management & Reporting",
    "Participant Feedback & Complaints Handling",
    "Privacy & Confidentiality Guaranteed",
    "Continuous Service Improvement"
];

export default function WhyUsPage() {
    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="py-24 md:py-32 relative overflow-hidden bg-slate-50">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/sarvies-images/aifaceswap-raw_cbfbec88ddafafb7db5bd6eab672efc6.png"
                        alt="Why Choose Safe Homenest Care"
                        fill
                        priority
                        className="object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50/20 via-slate-50/40 to-slate-50"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-700 text-xs font-bold uppercase tracking-wider mb-6"
                        >
                            <Shield size={14} />
                            Our Commitment to Excellence
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-7xl font-black font-display mb-6 tracking-tight leading-tight text-slate-900"
                        >
                            Why Choose <span className="text-primary italic">Safe Homenest Care?</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-slate-600 font-medium leading-relaxed"
                        >
                            At Safe Homenest Care, we are committed to delivering high-quality, compliant, and person-centred supports. Our services are designed to empower you while ensuring safety, dignity, and respect at every stage of care.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* Core Features Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="p-8 rounded-[2rem] bg-white border border-slate-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6">
                                    <feature.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed font-semibold">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Detailed Commitments Section */}
            <section className="py-24 bg-white text-slate-900 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] rounded-full translate-x-1/2 pointer-events-none"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight mb-6">
                                    Quality & Safeguarding <span className="text-primary italic">Commitment</span>
                                </h2>
                                <p className="text-lg text-slate-600 font-bold mb-8">
                                    We maintain strong policies and rigorous standards to ensure the highest level of care and safety for every participant.
                                </p>
                            </motion.div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {commitments.map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-4 rounded-xl shadow-sm"
                                    >
                                        <CheckCircle2 size={18} className="text-primary shrink-0" />
                                        <span className="text-sm font-black text-slate-800">{item}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:w-1/2 relative">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative rounded-[3rem] overflow-hidden border-8 border-slate-100 shadow-2xl aspect-square max-w-md mx-auto"
                            >
                                <Image
                                    src="/sarvies-images/assistance-with-daily-living.jpg"
                                    alt="Quality Care"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-xl">
                                    <p className="text-slate-900 text-sm font-black italic">
                                        "Safe Homenest Care is dedicated to delivering reliable, compliant, and empowering supports that promote independence."
                                    </p>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-white px-4">
                <div className="max-w-6xl mx-auto bg-slate-50 rounded-[3rem] p-12 md:p-20 text-center border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="relative z-10 space-y-8">
                        <Heart size={48} className="text-primary mx-auto mb-4" />
                        <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight text-slate-950">
                            Ready to Experience Better Care?
                        </h2>
                        <p className="text-lg md:text-xl text-slate-700 font-display font-medium max-w-2xl mx-auto">
                            Whether you're starting your journey or looking to transition providers, our team is here to guide you with patience and expertise.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Link
                                href="/contact"
                                className="bg-white text-slate-950 border border-slate-200 px-10 py-5 rounded-full font-bold shadow-sm hover:shadow-md hover:scale-105 transition-all flex items-center gap-3 text-lg"
                            >
                                Book a Free Consultation
                            </Link>
                            <Link
                                href="/services"
                                className="bg-white text-slate-950 border border-slate-200 px-10 py-5 rounded-full font-bold shadow-sm hover:shadow-md hover:scale-105 transition-all flex items-center gap-3 text-lg"
                            >
                                Explore Services
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
