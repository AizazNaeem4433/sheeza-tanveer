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
        <section className="relative w-full min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-20 py-16 md:py-24 bg-black overflow-hidden">
            {/* ===== Right Blob ===== */}
            <div className="absolute top-1/2 right-2 sm:right-6 md:right-10 w-[150px] sm:w-[200px] md:w-[300px] h-[150px] sm:h-[200px] md:h-[300px] -translate-y-1/2 pointer-events-none opacity-35">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>

            {/* ===== Left Blob ===== */}
            <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-2 sm:left-6 md:left-10 w-[150px] sm:w-[200px] md:w-[300px] h-[150px] sm:h-[200px] md:h-[300px] pointer-events-none opacity-35">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>

            {/* ===== Heading ===== */}
            <div className="w-full mb-12 md:mb-20 z-10 relative">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight text-center md:text-left">
                    <span style={{ color: "#6E6E6E" }}>Here’s how I</span> <br className="hidden sm:block" />
                    <span className="text-white">can help you</span>
                </h2>
            </div>

            {/* ===== Service Sections ===== */}
            <div className="flex flex-col w-full max-w-6xl mx-auto divide-y divide-[#2b2b2b] z-10 relative">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        className={`relative w-full py-6 sm:py-8 md:py-10 cursor-pointer group transition-all rounded-xl`}
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseLeave={() => setActiveIndex(null)}
                        animate={{
                            backgroundColor: activeIndex === index ? "rgba(160,160,160,0.1)" : "rgba(0,0,0,0)",
                        }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                        {/* Text Section */}
                        <div className="z-10 relative max-w-3xl pr-0 sm:pr-10">
                            <h3
                                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 transition-colors duration-300"
                                style={{ color: activeIndex === index ? "#FFFFFF" : "#6E6E6E" }}
                            >
                                {service.title}
                            </h3>
                            <p
                                className="text-base sm:text-lg md:text-xl leading-relaxed transition-colors duration-300"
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
                                    initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                                    exit={{ opacity: 0, scale: 0.8, rotate: -5 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                    className="hidden md:block absolute right-10 top-1/2 -translate-y-1/2 w-36 lg:w-44 h-36 lg:h-44 shadow-xl pointer-events-none rounded-lg overflow-hidden"
                                >
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover rounded-lg"
                                        sizes="(max-width: 1024px) 144px, 176px"
                                        priority
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default HowICanHelp;
