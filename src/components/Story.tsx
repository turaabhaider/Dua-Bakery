import React from "react";
import { motion } from "framer-motion";

const Story: React.FC = () => {
  return (
    <section
      id="story"
      className="py-20 lg:py-28 bg-[#E9DDF5]/35 border-y border-[#E8D8C5]/60"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-[2rem] overflow-hidden shadow-card border-4 border-[#FFF8F0]">
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=80"
                alt="Handcrafted baking at Dua Bakery"
                loading="lazy"
                className="w-full h-[380px] sm:h-[460px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs uppercase tracking-[0.22em] text-[#A66A91] font-semibold">
              Our Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-semibold text-[#51324F] leading-tight">
              Tradition, Creativity &amp; A Little Sweet Magic.
            </h2>
            <p className="text-base leading-relaxed text-[#59443B]/90">
              Based in Columbus, Ohio, Dua Bakery brings together handcrafted
              sweets, traditional Albanian and Greek dessert inspiration, and
              creative cheesecake flavors designed to make every gathering feel
              special.
            </p>
            <p className="text-base leading-relaxed text-[#59443B]/90">
              Whether it is a custom centerpiece cake, bite-sized mini pastries
              for a celebration table, or a vibrant purple ube cheesecake, every
              batch is crafted with warmth, attention to detail, and a genuine
              love for sharing good food.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Story;