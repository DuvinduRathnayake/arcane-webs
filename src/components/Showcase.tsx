"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const items = [
  {
    title: "E-Commerce",
    category: "Development",
    img: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Custom SaaS",
    category: "Software",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "UI/UX Design",
    category: "Creative",
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Brand Strategy",
    category: "Marketing",
    img: "https://images.unsplash.com/photo-1504868584819-f8eec2421750?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Showcase() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section with a Fade-In animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex justify-between items-end mb-16"
        >
          <div>
            <h2 className="text-sm font-bold text-brand-green uppercase tracking-[0.3em] mb-4">
              Our Portfolio
            </h2>
            <p className="text-4xl md:text-5xl font-black text-brand-dark tracking-tighter">
              Featured <span className="text-brand-green">Projects</span>
            </p>
          </div>
          <button className="hidden md:block text-brand-dark font-bold border-b-2 border-brand-green pb-1 hover:text-brand-green transition-colors">
            View All Work
          </button>
        </motion.div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            // Logic: Cards 0,1 come from Left (-70), Cards 2,3 come from Right (70)
            const xOffset = index < 2 ? -70 : 70;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: xOffset }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className="group cursor-pointer"
              >
                <div className="relative h-[400px] w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm group-hover:shadow-xl transition-all duration-500">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-brand-green text-xs font-bold uppercase tracking-widest mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-white text-xl font-bold">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
