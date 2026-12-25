import React from "react";
import { motion } from "framer-motion";
import { GALLERY_ITEMS } from "../data/bakeryData";

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFF8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A66A91] font-semibold">
            Sweet Moments
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold text-[#51324F]">
            From Our Kitchen to Your Table
          </h2>
          <p className="text-base text-[#59443B]/85">
            A visual glimpse into our cheesecakes, traditional desserts, custom
            cakes, and seasonal creations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`group relative rounded-3xl overflow-hidden shadow-soft bg-[#E8D8C5] ${
                item.span ?? ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-[#51324F]/75 via-[#51324F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs uppercase tracking-wider text-[#E9DDF5] font-medium">
                  {item.category}
                </span>
                <span className="font-serif text-2xl text-[#FFF8F0]">
                  {item.title}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;