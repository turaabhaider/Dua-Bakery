import React from "react";
import { motion } from "framer-motion";
import { SPECIALTIES } from "../data/bakeryData";

const Specialties: React.FC = () => {
  return (
    <section
      id="specialties"
      className="py-20 lg:py-28 bg-[#FFF8F0] border-t border-[#E8D8C5]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="space-y-2">
            <span className="font-script text-2xl text-[#A66A91]">
              Handcrafted Daily
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-medium text-[#51324F]">
              Featured Bakery Specialties
            </h2>
          </div>
          <p className="text-sm text-[#59443B]/80 max-w-sm">
            Custom cheesecakes, traditional Albanian and Greek desserts, cakes,
            and bite-sized mini pastries.
          </p>
        </div>

        {/* Clean 3-column circular-portrait cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {SPECIALTIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group flex flex-col items-start gap-4"
            >
              <div className="flex items-center gap-5 w-full">
                <div
                  className={`w-24 h-24 shrink-0 rounded-full overflow-hidden border-4 shadow-soft transition-transform duration-500 group-hover:scale-105 ${
                    item.featured
                      ? "border-[#A66A91]/60 ring-4 ring-[#E9DDF5]"
                      : "border-[#FFF8F0] ring-1 ring-[#E8D8C5]"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#A66A91] font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-serif font-semibold text-[#51324F] group-hover:text-[#A66A91] transition-colors leading-tight mt-0.5">
                    {item.title}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#59443B]/85 pl-1 border-l-2 border-[#E9DDF5]">
                <span className="block pl-3">{item.description}</span>
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;