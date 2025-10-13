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
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-8 py-4 sm:py-6 bg-transparent text-[#c5c5c5]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
    >
      <Link href="/" className="cursor-pointer uppercase">
        <TextRoll
          className="text-2xl sm:text-3xl font-bold tracking-wide text-[#c5c5c5] hover:text-[#9b8cff]"
        >
          Sheeza
        </TextRoll>
      </Link>

      <div
        onClick={() => setMenuOpen(!menuOpen)}
        className="relative cursor-pointer w-24 sm:w-[110px] h-10 sm:h-[42px] rounded-full bg-[#9b8cff] flex items-center justify-center overflow-hidden select-none group"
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
              className="absolute text-sm sm:text-lg text-white uppercase font-semibold"
            >
              <TextRoll className="text-sm sm:text-lg font-semibold text-white tracking-wider">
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
              className="absolute text-sm sm:text-lg text-white uppercase font-semibold"
            >
              <TextRoll className="text-sm sm:text-lg font-semibold text-white tracking-wider">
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
            className="fixed inset-0 bg-[#060010] text-white flex flex-col justify-start items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Top-right Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              className="absolute top-6 right-4 sm:right-8 px-3 sm:px-5 py-1 sm:py-2 border-2 border-[#9b8cff] text-[#9b8cff] rounded-full hover:bg-[#9b8cff] hover:text-white uppercase font-semibold transition-all"
            >
              Close
            </button>

            {/* Flowing Menu Section */}
            <div className="w-full h-full flex justify-center items-center mt-16 sm:mt-20">
              <FlowingMenu items={menuItems} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;