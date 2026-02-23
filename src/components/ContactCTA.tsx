"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function ContactCTA() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Different speeds for the "thick" geometry
  const yFast = useTransform(scrollYProgress, [0, 1], [-200, 200]);
  const ySlow = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <section
      ref={containerRef}
      className="relative py-48 px-6 bg-white overflow-hidden"
    >
      {/* --- THICK GEOMETRIC BACKGROUND ELEMENTS --- */}

      {/* 1. Large Thick Circle (Top Left) */}
      <motion.div
        style={{ y: yFast, rotate }}
        className="absolute top-0 left-[-5%] w-64 h-64 border-[12px] border-brand-dark/5 rounded-full lg:block hidden"
      />

      {/* 2. Brand Green Square (Mid Left) */}
      <motion.div
        style={{ y: ySlow }}
        animate={{
          rotate: [0, 10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 left-[10%] w-24 h-24 border-[8px] border-brand-green/20 rounded-2xl lg:block hidden"
      />

      {/* 3. Large Thick Square (Top Right) */}
      <motion.div
        style={{ y: ySlow, rotate: -20 }}
        className="absolute top-10 right-[5%] w-48 h-48 border-[15px] border-brand-dark/5 rounded-[40px] lg:block hidden"
      />

      {/* 4. Hollow Triangle / Diamond (Mid Right) */}
      <motion.div
        style={{ y: yFast, rotate: 45 }}
        className="absolute top-1/2 right-[12%] w-32 h-32 border-[10px] border-brand-green/10 rounded-lg lg:block hidden"
      />

      {/* 5. Floating Ring (Bottom Left) */}
      <motion.div
        style={{ y: ySlow }}
        className="absolute bottom-20 left-[18%] w-40 h-40 border-[10px] border-brand-dark/5 rounded-full lg:block hidden"
      />

      {/* 6. Heavy Accent Line (Bottom Right) */}
      <motion.div
        style={{ y: yFast }}
        className="absolute bottom-10 right-[15%] w-32 h-[12px] bg-brand-green/20 rounded-full lg:block hidden"
      />

      {/* --- THE MAIN CONTENT --- */}
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-dark rounded-[4rem] p-12 md:p-24 text-center shadow-[0_40px_100px_rgba(0,0,0,0.2)] relative"
        >
          <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.85]">
            Ready for the <br />
            <span className="text-brand-green italic font-serif">
              Next Level?
            </span>
          </h2>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">
            Contact Arcane Web Solutions today and let's start engineering your
            success.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-brand-green text-brand-dark px-14 py-7 rounded-full font-black text-2xl shadow-2xl hover:bg-white transition-colors"
          >
            GET IN TOUCH
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
