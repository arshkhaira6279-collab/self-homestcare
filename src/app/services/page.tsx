"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
    Heart,
    Users,
    Home,
    Car,
    BookOpen,
    ClipboardCheck,
    Palette,
    CheckCircle2,
    ArrowRight,
    ShieldCheck
} from "lucide-react";

const services = [
    {
        title: "Community Participation",
        description: "Helping participants stay socially connected through events, clubs, family visits, and volunteering opportunities. Our disability support workers help you build the skills and connections you need.",
        icon: Users,
        highlights: ["Skill Development", "Community Access", "Social Connections", "Independence Building", "Goal Achievement"],
        image: "/sarvies-images/assistance-with-daily-living.jpg"
    },
    {
        title: "Travel & Transportation Support",
        description: "Safe, reliable travel to medical visits, therapy, shopping, education, and work. We ensure you get where you need to be safely and comfortably.",
        icon: Car,
        highlights: ["Medical Appointments", "Social Outings", "Shopping Trips", "Therapy Sessions", "Safe Transport"],
        image: "/sarvies-images/travel-transportation-support.jpg"
    },
    {
        title: "Domestic Assistance",
        description: "A clean, organised home is the foundation of wellbeing. Our domestic assistance team helps with household tasks, including cleaning, laundry, meal preparation, and grocery shopping.",
        icon: Home,
        highlights: ["Cleaning & Organisation", "Laundry & Ironing", "Meal Preparation", "Grocery Shopping", "Housekeeping"],
        image: "/sarvies-images/woman-with-laundry-basket-smiling-camera.jpg.jpeg"
    },
    {
        title: "Activity Participation",
        description: "Engaging in meaningful activities, building hobbies, and participating in the things you love. Our respite care gives families a break while you enjoy personalized support.",
        icon: Heart,
        highlights: ["Short-term Stays", "In-home Respite", "Emergency Support", "Carer Wellbeing", "Safe Environment"],
        image: "/sarvies-images/activity-participation.jpg"
    },
    {
        title: "Support Coordination",
        description: "Navigating the NDIS can feel overwhelming. Our experienced support coordinators simplify the process, helping you understand your plan and connect with the right providers.",
        icon: ClipboardCheck,
        highlights: ["Plan Management", "Connecting Providers", "Advocacy", "Funding Optimization", "Service Monitoring"],
        image: "/sarvies-images/support-coordination.jpg"
    },
    {
        title: "Community Nursing",
        description: "Your health matters. Our registered community nurses deliver clinical care in the comfort of your home, from wound management to chronic condition monitoring.",
        icon: ShieldCheck,
        highlights: ["Wound Management", "Medication Support", "Chronic Condition Monitoring", "Post-Hospital Care", "Clinical Assessments"],
        image: "/sarvies-images/aifaceswap-raw_cbfbec88ddafafb7db5bd6eab672efc6.png"
    },
    {
        title: "Personal Care",
        description: "Daily routines should feel natural. Our personal care professionals assist with bathing, grooming, dressing, and mobility with the utmost sensitivity and respect.",
        icon: Heart,
        highlights: ["Showering & Grooming", "Toileting & Hygiene", "Dressing Assistance", "Medication Reminders", "Mobility Support"],
        image: "/sarvies-images/domestic-assistance.jpg"
    },
    {
        title: "Life Skills Development",
        description: "Knowledge builds confidence. Our training programs equip participants and families with practical skills for daily living and independence.",
        icon: BookOpen,
        highlights: ["First Aid Training", "Manual Handling", "Daily Living Skills", "Carer Education", "Accessible Learning"],
        image: "/sarvies-images/life-skills-development.jpg"
    },
];

export default function ServicesPage() {
    return (
        <div className="pt-20">
            {/* Header */}
            <section className="py-24 md:py-32 relative overflow-hidden bg-slate-50">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/sarvies-images/aifaceswap-raw_cbfbec88ddafafb7db5bd6eab672efc6.png"
                        alt="Safe Homenest Care Services"
                        fill
                        priority
                        className="object-cover object-top opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-50/20 via-slate-50/40 to-slate-50"></div>
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-extrabold font-display mb-6 text-slate-900 tracking-tighter"
                    >
                        Our <span className="text-primary italic">Services</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg md:text-2xl text-slate-700 font-display font-bold max-w-3xl mx-auto leading-relaxed"
                    >
                        High-quality, person-centred disability support services that promote independence,
                        wellbeing, and social inclusion through compassionate, culturally respectful care.
                    </motion.p>
                </div>
            </section>

            {/* Services List */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-24">
                        {services.map((service, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`flex flex-col lg:flex-row gap-8 md:gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                {/* Image */}
                                <div className="lg:w-1/2 relative">
                                    <div className="absolute -inset-4 bg-primary/5 rounded-[2.5rem] -z-10" />
                                    <div className="rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/3]">
                                        <img
                                            src={service.image}
                                            alt={service.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="lg:w-1/2 space-y-6">
                                    <div className="w-16 h-16 gradient-brand rounded-2xl flex items-center justify-center text-white mb-4">
                                        <service.icon size={32} />
                                    </div>
                                    <h2 className="text-2xl md:text-5xl font-black font-display text-slate-900 tracking-tight">{service.title}</h2>
                                    <p className="text-slate-700 text-lg leading-relaxed font-bold">{service.description}</p>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-slate-100">
                                        {service.highlights.map((h, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className="w-6 h-6 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                                                    <CheckCircle2 size={14} className="text-primary flex-shrink-0" />
                                                </div>
                                                <span className="font-bold text-slate-800 text-sm">{h}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-4">
                                        <Link
                                            href="/contact"
                                            className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all text-lg group"
                                        >
                                            Enquire About This Service
                                            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-24 bg-white px-4">
                <div className="max-w-6xl mx-auto bg-slate-50 rounded-[3rem] p-12 md:p-20 text-center border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="relative z-10 space-y-8">
                        <h2 className="text-4xl md:text-6xl font-black font-display tracking-tight text-slate-950">
                            Need Help With Your Care Plan?
                        </h2>
                        <p className="text-lg md:text-xl text-slate-700 font-display font-bold max-w-3xl mx-auto leading-relaxed">
                            Our experienced support coordinators can help you understand your plan, connect with the right providers, and make the most of your funding. No jargon. Just honest, caring support.
                        </p>
                        <div className="flex justify-center pt-4">
                            <Link
                                href="/contact"
                                className="bg-white text-slate-950 border border-slate-200 px-10 py-5 rounded-full font-bold shadow-sm hover:shadow-md hover:scale-105 transition-all flex items-center gap-3 text-lg group"
                            >
                                Contact Our Team
                                <ArrowRight size={22} className="transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
