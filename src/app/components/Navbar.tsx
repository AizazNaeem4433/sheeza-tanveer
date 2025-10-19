"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import FlowingMenu from "@/components/FlowingMenu";
import { TextRoll } from "./TextRoll";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { link: "/about", text: "About Me", image: "https://picsum.photos/600/400?random=1" },
    { link: "/projects", text: "Projects", image: "https://picsum.photos/600/400?random=2" },
    { link: "/contact", text: "Contact", image: "https://picsum.photos/600/400?random=3" },
  ];

  const textVariants = {
    hidden: { y: "100%", opacity: 0 },
    visible: { y: "0%", opacity: 1 },
    exit: { y: "-100%", opacity: 0 },
  };

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-8 md:px-12 py-3 sm:py-5 md:py-6 bg-black text-[#c5c5c5]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      {/* Logo */}
      <Link href="/" className="cursor-pointer uppercase flex items-center">
        <TextRoll
          className="text-xl sm:text-2xl md:text-3xl font-bold tracking-wide text-[#c5c5c5] hover:text-[#9b8cff] transition-colors"
        >
          Sheeza
        </TextRoll>
      </Link>

      {/* Menu Toggle Button */}
      <div
        onClick={() => setMenuOpen(!menuOpen)}
        className="relative cursor-pointer w-20 sm:w-[100px] md:w-[110px] h-9 sm:h-[40px] md:h-[42px] rounded-full bg-[#9b8cff] flex items-center justify-center overflow-hidden select-none group shadow-md active:scale-95 transition-transform"
      >
        <AnimatePresence mode="wait">
          {!menuOpen ? (
            <motion.span
              key="menu"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="absolute text-xs sm:text-sm md:text-lg text-white uppercase font-semibold"
            >
              <TextRoll className="text-xs sm:text-sm md:text-lg font-semibold text-white tracking-wider">
                Menu
              </TextRoll>
            </motion.span>
          ) : (
            <motion.span
              key="close"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="absolute text-xs sm:text-sm md:text-lg text-white uppercase font-semibold"
            >
              <TextRoll className="text-xs sm:text-sm md:text-lg font-semibold text-white tracking-wider">
                Close
              </TextRoll>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* ===== Flowing Menu Overlay ===== */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-[#060010] text-white flex flex-col justify-start items-center overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Top-right Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-4 right-3 sm:top-6 sm:right-6 md:right-8 px-3 sm:px-5 py-1 sm:py-2 border-2 border-[#9b8cff] text-[#9b8cff] rounded-full hover:bg-[#9b8cff] hover:text-white uppercase font-semibold text-xs sm:text-sm md:text-base transition-all"
            >
              Close
            </button>

            {/* Flowing Menu Section */}
            <div className="w-full h-full flex justify-center items-center mt-16 sm:mt-20 px-4">
              <FlowingMenu items={menuItems} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
