   /* eslint-disable */
"use client";

import ScrollVelocity from "@/components/ScrollVelocity";
import React, { useRef, useEffect } from "react";
import ReactLenis from "lenis/react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TechStackScroll = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const iconsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !headingRef.current || !iconsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".letter", {
        duration: 0.6,
        opacity: 0,
        scale: 0,
        rotation: 180,
        y: 30,
        stagger: 0.05,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(".icon-item", {
        duration: 0.8,
        y: 60,
        opacity: 0,
        scale: 0.8,
        rotationY: 360,
        stagger: 0.1,
        ease: "elastic.out(1, 0.3)",
      })
      .to(".icon-item", {
        duration: 2,
        y: -10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          amount: 0.5,
        },
        delay: 0.5,
      }, "-=0.5");

      gsap.from(".divider-line", {
        duration: 1,
        scaleX: 0,
        transformOrigin: "center",
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const icons = [
    { src: "https://cdn.simpleicons.org/nextdotjs/ffffff", label: "Next.js" },
    { src: "https://cdn.simpleicons.org/n8n/f65b3d", label: "n8n" },
    { src: "https://cdn.simpleicons.org/openai/10a37f", label: "OpenAI SDK" },
    { src: "https://cdn.simpleicons.org/python/3776AB", label: "Python" },
    { src: "https://cdn.simpleicons.org/tailwindcss/38bdf8", label: "TailwindCSS" },
    { src: "https://cdn.simpleicons.org/github/ffffff", label: "GitHub" },
    { src: "https://cdn.simpleicons.org/postgresql/336791", label: "PostgreSQL" },
  ];

  const text = "{Tech stack to integrate}";
  const chars = text.split("");

  const velocity = 2;

  const allTexts = [
    "GITHUB",
    "PYTHON",
    "N8N",
    "NEXT JS",
    "TAILWINDCSS",
    "OPENAI SDK",
    "POSTGRESQL",
    "TYPESCRIPT",
    "SUPABASE",
  ];

  const perLine = Math.ceil(allTexts.length / 3);
  const firstRow = allTexts.slice(0, perLine);
  const secondRow = allTexts.slice(perLine, perLine * 2);
  const thirdRow = allTexts.slice(perLine * 2);

  return (
    <ReactLenis root>
      <section
        ref={sectionRef}
        className="relative flex flex-col items-center justify-center h-screen overflow-hidden bg-black text-white px-4 sm:px-8 md:px-12 lg:px-16 pt-2 sm:pt-4 md:pt-6"
      >
        <span className="absolute top-4  text-xs sm:text-sm md:text-base text-gray-500">
            Scroll down to explore more
        </span>
        {/* Animated Heading */}
        <h2
          ref={headingRef}
          className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-bold uppercase tracking-tight mb-4 sm:mb-6 md:mb-8 text-center text-white leading-tight"
          style={{ perspective: "600px" }}
        >
          {chars.map((char, i) => (
            <span
              key={i}
              className="letter text-[#9b8cff] inline-block"
            >
              {char}
            </span>
          ))}
        </h2>

        {/* Divider */}
        <div className="divider-line h-[2px] w-16 sm:w-24 md:w-32 bg-gradient-to-r from-transparent via-[#9b8cff] to-transparent mb-6 sm:mb-10 md:mb-14" />

        {/* Animated Icons */}
        <div 
          ref={iconsRef}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 sm:gap-6 md:gap-8 items-center justify-center w-full max-w-6xl"
        >
          {icons.map(({ src, label },) => (
            <div
              key={label}
              className="icon-item flex flex-col items-center justify-center text-center"
            >
              <img
                src={src}
                alt={label}
                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 object-contain transition-transform duration-500 hover:scale-110"
              />
              <span className="mt-1 sm:mt-2 md:mt-3 text-xs sm:text-sm md:text-base font-medium uppercase text-gray-400">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <motion.section
        className="relative flex flex-col items-center justify-center bg-black text-white overflow-hidden px-4 sm:px-8 md:px-12 lg:px-16 space-y-4 sm:space-y-6 md:space-y-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <ScrollVelocity
          texts={firstRow}
          velocity={velocity}
          className="scroll-marquee text-gray-400 text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold"
        />
        <ScrollVelocity
          texts={secondRow}
          velocity={-velocity} 
          className="scroll-marquee text-gray-400 text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold"
        />
        <ScrollVelocity
          texts={thirdRow}
          velocity={velocity * 1.2} 
          className="scroll-marquee text-gray-400 text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold"
        />
      </motion.section>
    </ReactLenis>
  );
};

export default TechStackScroll;