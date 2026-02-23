"use client";
import { motion } from "framer-motion";

const words = [
  "Web Development",
  "UI/UX Design",
  "SEO Strategy",
  "E-commerce",
  "Next.js",
  "Digital Strategy",
];

export default function Marquee() {
  return (
    <div className="relative flex overflow-x-hidden border-y border-gray-100 bg-white py-12 select-none">
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: "-10%" }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex whitespace-nowrap"
      >
        {[...words, ...words].map((word, index) => (
          <span
            key={index}
            className={`text-5xl md:text-7xl font-black uppercase tracking-tighter mx-10 flex items-center ${
              index % 2 === 0 ? "text-brand-green" : "text-brand-dark"
            }`}
          >
            {word}
            {/* Minimalist dot separator */}
            <span className="ml-20 opacity-20 text-brand-dark">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
