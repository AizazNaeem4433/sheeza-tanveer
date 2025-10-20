"use client"
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      className="bg-black text-white px-6 py-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wide">Sheeza</div>

        {/* Navigation */}
        <nav className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-gray-400 transition">Home</a>
          <a href="#" className="hover:text-gray-400 transition">Portfolio</a>
          <a href="#" className="hover:text-gray-400 transition">About</a>
          <a href="#" className="hover:text-gray-400 transition">Contact</a>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-5 text-lg">
          <a href="#" className="hover:text-gray-400 transition" aria-label="GitHub">
            <i className="fab fa-github"></i>
          </a>
          <a href="#" className="hover:text-gray-400 transition" aria-label="LinkedIn">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a href="#" className="hover:text-gray-400 transition" aria-label="Behance">
            <i className="fab fa-behance"></i>
          </a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-xs text-gray-500 mt-8">
        &copy; {new Date().getFullYear()} Sheeza. All rights reserved.
      </div>
    </motion.footer>
  );
};

export default Footer;
