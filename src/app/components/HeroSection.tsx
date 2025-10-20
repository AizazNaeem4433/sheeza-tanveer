/* eslint-disable */

"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion, useSpring } from "framer-motion";
import localFont from "next/font/local";
import Orb from "@/components/Orb";
import router from "next/router";

const xeolaFont = localFont({
  src: "../fonts/xeolad.otf",
  display: "swap",
});

export default function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<HTMLSpanElement[]>([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const setTextRef = (el: HTMLSpanElement | null, index: number) => {
    if (el) textRefs.current[index] = el;
  };

  // === Mouse follow setup ===
  const xSpring = useSpring(0, { mass: 0.1, damping: 10, stiffness: 131 });
  const ySpring = useSpring(0, { mass: 0.1, damping: 10, stiffness: 131 });
  const opacitySpring = useSpring(0, { mass: 0.1, damping: 10, stiffness: 131 });
  const scaleSpring = useSpring(0, { mass: 0.1, damping: 10, stiffness: 131 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    xSpring.set(e.clientX - bounds.left);
    ySpring.set(e.clientY - bounds.top);
  };

  const handlePointerEnter = () => {
    opacitySpring.set(1);
    scaleSpring.set(1);
  };

  const handlePointerLeave = () => {
    opacitySpring.set(0);
    scaleSpring.set(0);
  };

  // === GSAP intro animation ===
  useEffect(() => {
    const timeout = setTimeout(() => {
      const refs = [imageRef.current, ...textRefs.current, buttonRef.current].filter(Boolean);

      gsap.set(refs, {
        opacity: 0,
        y: 20,
      });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (imageRef.current) {
        tl.to(imageRef.current, {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
        });
      }

      if (textRefs.current.length) {
        tl.to(
          textRefs.current,
          {
            opacity: 1,
            y: 0,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.7"
        );
      }

      if (buttonRef.current) {
        tl.to(
          buttonRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.4"
        );
      }
    }, 50);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      <section
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          backgroundColor: "black",
        }}
        className="flex flex-col md:flex-col items-center justify-center text-center px-4 sm:px-6 md:px-10 mt-8 sm:mt-10"
      >
        {/* Background Orb */}
        <div className="absolute inset-0 z-15 w-full h-full">
          <Orb hoverIntensity={2} rotateOnHover={true} hue={0} forceHoverState={false} />
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] z-0"></div>

        {/* Mouse Follow Circle */}
        <motion.div
          style={{
            x: xSpring,
            y: ySpring,
            opacity: opacitySpring,
            scale: scaleSpring,
            translateX: "-50%",
            translateY: "-50%",
          }}
          className="pointer-events-none fixed top-0 left-0 z-40 w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-full bg-[#9b8cff]/60 blur-[2px]"
        />

        {/* Foreground Content */}
        <div className="relative z-20 text-[#c5c5c5] px-4 sm:px-6 max-w-[90%] md:max-w-[700px] lg:max-w-[900px]">
          {/* Profile Image */}
          <div
            ref={imageRef}
            className="opacity-0 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#9b8cff] shadow-[0_0_40px_#9b8cff60] mb-6 items-center mx-auto scale-90 z-0"
          >
            <img
              src="/hijab.png"
              alt="Sheeza"
              className="w-full h-full object-cover z-0"
            />
          </div>

          {/* Text */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium mb-6 leading-tight tracking-tight">
            <span ref={(el) => setTextRef(el, 0)} className="opacity-0 inline-block">
              Hay! I&apos;m{" "}
              <span
                className={`${xeolaFont.className} text-5xl sm:text-6xl md:text-7xl font-bold uppercase`}
                style={{ color: "#9b8cff" }}
              >
                sheeza
              </span>
            </span>
            <br />
            <span
              ref={(el) => setTextRef(el, 1)}
              className="opacity-0 inline-block text-2xl sm:text-3xl md:text-4xl font-semibold text-[#c5c5c5]"
            >
              Developer & Designer
            </span>
            <br />
            <span
              ref={(el) => setTextRef(el, 2)}
              className="opacity-0 inline-block text-lg sm:text-xl md:text-2xl font-light text-[#a3a3a3] mt-4"
            >
              I Build Agentic AI Systems That Think & Automate
            </span>
          </h1>
          </div>
      </section>
    </main>
  );
}
