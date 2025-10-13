"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const services = [
    {
        title: "AI Chatbots",
        description:
            "Intelligent conversational bots using Gemini, LangChain, and OpenAI Agent SDK to automate business workflows.",
        image: "/chat-bot.jpg",
    },
    {
        title: "Web & App Development",
        description:
            "Beautiful, responsive web and app experiences built with React, Tailwind, and FastAPI — clean, fast, and modern.",
        image: "/web-app.jpg",
    },
    {
        title: "Automation Systems",
        description:
            "Automate repetitive processes and connect tools seamlessly with smart FastAPI-powered backend automations.",
        image: "/automation.jpg",
    },
    {
        title: "Creative AI Solutions",
        description:
            "From accounting bots to lead scrapers — creative, scalable AI solutions crafted for performance and impact.",
        image: "/solutions.jpg",
    },
];

const HowICanHelp: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    return (
        <section className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-20 py-24 bg-black overflow-hidden">
            {/* ===== Right Blob (already there) ===== */}
            <div className="absolute top-1/2 right-10 w-[300px] h-[300px] -translate-y-1/2 pointer-events-none opacity-35">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>

            {/* ===== Left Blob (new, lower position) ===== */}
            <div className="absolute bottom-10 left-10 w-[300px] h-[300px] pointer-events-none opacity-35">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>



            {/* ===== Heading ===== */}
            <div className="w-full mb-20 z-10 relative">
                <h2 className="text-5xl font-semibold leading-tight">
                    <span style={{ color: "#6E6E6E" }}>Here’s how I</span> <br />
                    <span className="text-white">can help you</span>
                </h2>
            </div>

            {/* ===== Service Sections ===== */}
            <div className="flex flex-col w-full max-w-6xl divide-y divide-[#2b2b2b] z-10 relative">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="relative w-full py-10 cursor-pointer group transition-all"
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseLeave={() => setActiveIndex(null)}
                    >
                        {/* Text Section */}
                        <div className="z-10 relative max-w-3xl">
                            <h3
                                className="text-4xl font-bold mb-3 transition-colors duration-300"
                                style={{ color: activeIndex === index ? "#FFFFFF" : "#6E6E6E" }}
                            >
                                {service.title}
                            </h3>
                            <p
                                className="text-lg md:text-xl leading-relaxed transition-colors duration-300"
                                style={{ color: activeIndex === index ? "#FFFFFF" : "#6E6E6E" }}
                            >
                                {service.description}
                            </p>
                        </div>

                        {/* Hover Image */}
                        <AnimatePresence>
                            {activeIndex === index && (
                                <motion.div
                                    key={service.image}
                                    initial={{ opacity: 0, x: 100 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 100 }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                    className="absolute right-10 top-1/2 -translate-y-1/2 w-44 h-44 shadow-xl pointer-events-none rounded-lg overflow-hidden"
                                >
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover rounded-lg"
                                        sizes="176px" // 44 * 4 = 176px
                                        priority
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HowICanHelp;
