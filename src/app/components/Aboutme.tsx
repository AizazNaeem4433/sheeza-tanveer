"use client";

import React from "react";
import DecryptedText from "@/components/DecryptedText";
import TiltedCard from "@/components/TiltedCard";

const AboutMe: React.FC = () => {
    return (
        <section className="w-full min-h-screen flex flex-col items-center justify-center bg-transparent px-6 md:px-20 py-16">
            {/* Heading */}
            <h2
                className="text-center text-4xl font-semibold mb-12"
                style={{ color: "#CFCFCF" }}
            >
                About Me
            </h2>

            {/* Content */}
            <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl">
                {/* Text Section */}
                <div className="md:w-1/2 w-full text-left mb-10 md:mb-0 space-y-4">
                    <DecryptedText
                        text="Hi, I’m Sheeza — a creative and detail-oriented developer passionate about blending design and intelligence."
                        animateOn="both"
                        revealDirection="center"
                        speed={170}
                        className="text-base md:text-lg leading-relaxed"
                        parentClassName="text-left"
                        style={{ color: "#CFCFCF" }}
                    />

                    <DecryptedText
                        text="I love experimenting with new technologies — from integrating
              Gemini API and Pinecone for conversational AI, to designing
              beautiful web experiences using Next.js, Tailwind, and GSAP. Every
              project I build reflects my curiosity, precision, and creative
              problem-solving mindset."
                        animateOn="both"
                        revealDirection="center"
                        speed={170}
                        className="text-base md:text-lg leading-relaxed"
                        style={{ color: "#CFCFCF" }}
                    />

                    <DecryptedText
                        text="My work focuses on crafting smooth, human-like AI experiences — from accounting chatbots to intelligent automation tools. I thrive on transforming complex ideas into sleek, functional, and scalable solutions with a touch of creative flair."
                        animateOn="both"
                        revealDirection="center"
                        speed={170}
                        className="text-base md:text-lg leading-relaxed"
                        style={{ color: "#CFCFCF" }}
                    />
                </div>

                {/* Image Section with TiltedCard */}
                <div className="md:w-1/2 w-full flex justify-center md:justify-end">
                    <TiltedCard
                        imageSrc="/sheeza.png"
                        altText="Sheeza Malik"
                        captionText="Sheeza Malik — AI Developer"
                        containerHeight="400px"
                        containerWidth="400px"
                        imageHeight="400px"
                        imageWidth="400px"
                        rotateAmplitude={10}
                        scaleOnHover={1.1}
                        showMobileWarning={false}
                        showTooltip={true}
                        displayOverlayContent={true}
                        overlayContent={
                            <p className="text-sm text-[#CFCFCF] font-medium">
                                Building creative AI solutions
                            </p>
                        }
                    />
                </div>

            </div>
            {/* ===== Top Right Blob ===== */}
            <div className="absolute top-10 right-10 w-[300px] h-[300px] pointer-events-none opacity-25">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>

            {/* ===== Bottom Left Blob ===== */}
            <div className="absolute bottom-10 left-10 w-[300px] h-[300px] pointer-events-none opacity-25">
                <div className="blob-outer-container">
                    <div className="blob-inner-container">
                        <div className="blob" />
                    </div>
                </div>
            </div>

        </section>
    );
};

export default AboutMe;
