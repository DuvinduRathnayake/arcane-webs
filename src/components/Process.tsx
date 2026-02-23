"use client";
import { motion } from "framer-motion";

const steps = [
  {
    no: "01",
    title: "Discovery & Strategy",
    text: "We dive deep into your business goals to architect a custom digital roadmap.",
  },
  {
    no: "02",
    title: "Design & Prototype",
    text: "Our designers craft a high-fidelity visual experience tailored to your brand.",
  },
  {
    no: "03",
    title: "Development & Launch",
    text: "We build with elite precision using Next.js to ensure maximum speed and SEO.",
  },
];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-white border-t border-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 rounded-3xl hover:bg-gray-50 transition-colors group"
            >
              {/* Big background number */}
              <span className="absolute top-4 right-8 text-8xl font-black text-gray-50 group-hover:text-brand-green/10 transition-colors">
                {step.no}
              </span>

              <div className="relative z-10">
                <div className="w-12 h-12 bg-brand-green text-white rounded-full flex items-center justify-center font-bold mb-6">
                  {step.no}
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4">
                  {step.title}
                </h3>
                <p className="text-brand-muted leading-relaxed">{step.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
