"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";

const ContactPage: React.FC = () => {
  return (
    <section className="min-h-screen bg-[#111] text-white py-20 px-6 flex flex-col items-center">
      {/* Page Heading */}
      <motion.div
        className="text-center max-w-2xl mb-16"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#e81cff] to-[#40c9ff] text-transparent bg-clip-text">
          Contact Us
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Have a question, project idea, or collaboration in mind? I’d love to
          hear from you. Whether you’re looking to bring your vision to life,
          discuss design and development possibilities, or simply want to say
          hello — feel free to reach out through the form or the contact details
          below. I value every message and make sure to respond as soon as
          possible. Let’s connect and create something amazing together — your
          next big idea deserves to stand out!
        </p>
      </motion.div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl w-full">
        {/* Left Side — Contact Info */}
        <motion.div
          className="flex flex-col justify-center gap-6 bg-[#1a1a1a] p-8 rounded-2xl border border-[#2b2b2b] shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>

          <motion.a
            whileHover={{ scale: 1.05, x: 5 }}
            href="tel:+15551234567"
            className="flex items-center gap-4 text-gray-300 hover:text-[#e81cff] transition"
          >
            <Phone className="text-[#e81cff]" size={20} />
            <span>+1 (555) 123-4567</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, x: 5 }}
            href="mailto:hello@myportfolio.com"
            className="flex items-center gap-4 text-gray-300 hover:text-[#9b8cff] transition"
          >
            <Mail className="text-[#9b8cff]" size={20} />
            <span>hello@myportfolio.com</span>
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.05, x: 5 }}
            href="https://www.google.com/maps?q=New+York,+USA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 text-gray-300 hover:text-[#e81cff] transition"
          >
            <MapPin className="text-[#e81cff]" size={20} />
            <span>New York, USA</span>
          </motion.a>

          <div className="flex gap-4 mt-6">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <motion.a
                key={i}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href={
                  i === 0
                    ? "https://github.com"
                    : i === 1
                    ? "https://linkedin.com"
                    : "https://twitter.com"
                }
                target="_blank"
                rel="noopener noreferrer"
                className={`transition ${
                  i === 1
                    ? "hover:text-[#40c9ff]"
                    : "hover:text-[#e81cff]"
                }`}
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right Side — Contact Form */}
        <motion.div
          className="relative w-full rounded-2xl p-[2px] overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {/* Animated border gradient */}
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(145deg,transparent_35%,#e81cff,#40c9ff)] bg-[length:200%_200%]"
            animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
            transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
          />

          {/* Form container */}
          <div className="relative bg-[#212121] rounded-2xl p-8 z-10">
            <motion.form
              className="flex flex-col gap-5"
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              {["Full Name", "Phone Number", "Email"].map((label, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <label className="text-[#717171] font-semibold text-xs">
                    {label}
                  </label>
                  <input
                    required
                    type={
                      label === "Email"
                        ? "email"
                        : label === "Phone Number"
                        ? "tel"
                        : "text"
                    }
                    placeholder={
                      label === "Full Name"
                        ? "John Doe"
                        : label === "Phone Number"
                        ? "+1 555 123 4567"
                        : "you@company.com"
                    }
                    className="w-full p-3 rounded-lg bg-transparent border border-[#414141] text-white placeholder:opacity-50 focus:outline-none focus:border-[#e81cff]"
                  />
                </div>
              ))}

              {/* Message */}
              <div className="flex flex-col gap-1">
                <label className="text-[#717171] font-semibold text-xs">
                  Message
                </label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full p-3 rounded-lg bg-transparent border border-[#414141] text-white resize-none placeholder:opacity-50 focus:outline-none focus:border-[#e81cff]"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="mt-4 px-4 py-3 w-[40%] bg-[#313131] border border-[#414141] rounded-md font-semibold text-[#717171] hover:bg-white hover:text-black hover:border-white transition"
              >
                Submit
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactPage;
