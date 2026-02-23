"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef(null);

  // Track scroll for the Parallax effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Movement speeds: some go up, some go down
  const yFast = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <motion.section
      ref={containerRef}
      className="relative flex flex-col items-center justify-center py-40 px-6 text-center bg-white overflow-hidden min-h-[90vh]"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* --- BACKGROUND DECORATIVE ELEMENTS --- */}

      {/* 1. Massive Outlined Circle (Top Right) */}
      <motion.div
        style={{ y: yFast, rotate }}
        className="absolute top-10 right-[-5%] w-96 h-96 border-[15px] border-brand-dark/5 rounded-full hidden lg:block pointer-events-none"
      />

      {/* 2. Thick Brand Green Square (Mid Left) */}
      <motion.div
        style={{ y: ySlow }}
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[5%] w-32 h-32 border-[10px] border-brand-green/10 rounded-[30px] hidden lg:block pointer-events-none"
      />

      {/* 3. Small Solid Accent (Bottom Right) */}
      <motion.div
        style={{ y: yFast }}
        className="absolute bottom-20 right-[15%] w-12 h-12 bg-brand-green/5 rounded-full hidden lg:block pointer-events-none"
      />

      {/* 4. Hollow Ring (Top Left) */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute top-20 left-[15%] w-20 h-20 border-[6px] border-brand-dark/5 rounded-full hidden lg:block pointer-events-none"
      />

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          variants={itemVariants}
          className="mb-6 px-4 py-1 border border-brand-green/20 bg-brand-green/5 rounded-full"
        >
          <span className="text-sm font-semibold text-brand-green uppercase tracking-[0.2em]">
            Premium Web Development
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-9xl font-black text-brand-dark tracking-tighter max-w-6xl leading-[0.85] mb-8"
        >
          We Build <span className="text-brand-green">Digital</span>{" "}
          Masterpieces
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-brand-muted max-w-2xl leading-relaxed mb-12"
        >
          Arcane Web Solutions combines high-end design with elite engineering
          to help your business dominate the digital landscape.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="px-12 py-6 bg-brand-dark text-white rounded-full font-bold hover:bg-brand-green transition-all shadow-2xl hover:scale-105 active:scale-95">
            Start Your Project
          </button>
          <button className="px-12 py-6 border-2 border-gray-100 text-brand-dark rounded-full font-bold hover:bg-gray-50 transition-all">
            View Our Work
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
