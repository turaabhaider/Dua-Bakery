import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles, MapPin } from "lucide-react";

const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-32 lg:pb-20 overflow-hidden bg-[#FFF8F0]"
    >
      {/* Right-side editorial showcase panel (replaces the flat purple rectangle) */}
      <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-[35%] bg-gradient-to-b from-[#E9DDF5]/85 via-[#E9DDF5]/55 to-[#E8D8C5]/55 border-l border-[#E8D8C5]/80 pointer-events-none">
        {/* Soft decorative blooms */}
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#A66A91]/15 blur-2xl" />
        <div className="absolute bottom-12 left-8 w-64 h-64 rounded-full bg-[#FFF8F0]/70 blur-2xl" />

        {/* Subtle SVG botanical linework */}
        <svg
          className="absolute top-28 right-8 w-36 h-48 text-[#51324F]/15"
          viewBox="0 0 140 200"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M70 190 C68 130, 74 75, 92 18"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M72 135 C42 122, 26 102, 20 82 C44 86, 62 106, 72 135 Z"
            fill="currentColor"
          />
          <path
            d="M77 98 C106 84, 122 64, 128 42 C104 48, 86 68, 77 98 Z"
            fill="currentColor"
          />
          <path
            d="M74 162 C100 154, 116 140, 124 122 C102 124, 86 138, 74 162 Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom-right panel content: Signature Ube highlight + Farmers Markets */}
        <div className="absolute bottom-8 left-7 right-7 z-10 space-y-3">
          <a
            href="#specialties"
            className="block rounded-2xl bg-[#FFF8F0]/85 backdrop-blur-md border border-white/90 p-4 shadow-soft hover:bg-[#FFF8F0] transition-colors"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#A66A91]">
                <Sparkles size={12} /> Signature Highlight
              </span>
              <span className="text-[11px] font-medium text-[#51324F]">
                View →
              </span>
            </div>
            <p className="font-serif text-xl font-semibold text-[#51324F] mt-1">
              Ube Cheesecake
            </p>
            <p className="text-xs text-[#59443B]/80 mt-0.5">
              Inspired by Dua Bakery&apos;s purple magic &amp; social creations.
            </p>
          </a>

          <a
            href="#find-us"
            className="flex items-center justify-between rounded-2xl bg-[#51324F] text-[#FFF8F0] px-4 py-3 shadow-soft hover:bg-[#A66A91] transition-colors"
          >
            <span className="inline-flex items-center gap-2 text-xs font-medium">
              <MapPin size={14} className="text-[#E9DDF5]" />
              Worthington &amp; Grandview Markets
            </span>
            <span className="text-[11px] text-[#E9DDF5]">Find Us</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 flex items-center min-h-[75vh]">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-6"
          >
            <h1 className="text-5xl sm:text-6xl xl:text-[4.25rem] font-serif font-medium leading-[1.06] text-[#51324F]">
              A Little{" "}
              <span className="italic text-[#A66A91]">Sweetness,</span>
              <br />
              A Lot of{" "}
              <span className="italic text-[#51324F]">Love.</span>
            </h1>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#51324F]/20 bg-white/75 text-[#59443B] text-xs font-medium">
              <Heart size={13} className="text-[#A66A91]" />
              <span>Handcrafted with love in Columbus, Ohio</span>
            </div>

            <p className="text-base text-[#59443B]/90 leading-relaxed max-w-md">
              Handcrafted custom cheesecakes, traditional Albanian and Greek
              desserts, and sweet creations made to bring people together.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#specialties"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium hover:bg-[#A66A91] transition-all shadow-soft group"
              >
                Explore Our Treats
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#51324F]/30 bg-white/70 text-[#51324F] text-sm font-medium hover:bg-[#E9DDF5]/60 transition-colors"
              >
                Order or Inquire
              </a>
            </div>
          </motion.div>

          {/* Center/Right Editorial Arched Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 relative flex items-center justify-center pt-6 lg:pt-0 lg:pb-20"
          >
            {/* Rotating Columbus Stamp Badge */}
            <div className="hidden sm:flex items-center justify-center w-24 h-24 rounded-full border border-dashed border-[#A66A91]/60 bg-[#FFF8F0]/95 text-[#51324F] absolute -top-4 left-6 md:left-14 z-20 shadow-soft animate-[spin_28s_linear_infinite]">
              <div className="text-center leading-tight -rotate-12">
                <p className="text-[8px] uppercase tracking-[0.2em] text-[#A66A91] font-semibold">
                  Artisan
                </p>
                <p className="font-serif text-xs font-bold">Columbus</p>
                <p className="text-[8px] uppercase tracking-[0.2em] text-[#A66A91] font-semibold">
                  Ohio
                </p>
              </div>
            </div>

            {/* Small Left Arch */}
            <div className="hidden sm:block w-36 md:w-44 h-48 md:h-56 rounded-t-full overflow-hidden border-4 border-[#FFF8F0] shadow-card -mr-10 mt-28 z-20 bg-[#E8D8C5]">
              <img
                src="https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80"
                alt="Traditional layered Albanian and Greek dessert"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Center Main Arch */}
            <div className="relative w-72 sm:w-80 md:w-[340px] h-[380px] sm:h-[440px] rounded-t-full overflow-hidden border-[6px] border-[#FFF8F0] shadow-card z-10 bg-[#E8D8C5]">
              <img
                src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=85"
                alt="Signature handcrafted cheesecake at Dua Bakery"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Small Right Arch + Clean Script Caption Below */}
            <div className="hidden sm:flex flex-col items-center -ml-8 mt-24 z-20">
              <div className="w-32 md:w-36 h-40 md:h-44 rounded-t-full overflow-hidden border-4 border-[#FFF8F0] shadow-card bg-[#E8D8C5]">
                <img
                  src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=600&q=80"
                  alt="Artisan berry pastry"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="mt-3 px-3.5 py-1.5 rounded-2xl bg-[#FFF8F0]/90 border border-[#E8D8C5] shadow-soft -rotate-3">
                <p className="font-script text-xl md:text-2xl text-[#51324F] text-center leading-tight">
                  Albanian &amp; Greek
                  <br />
                  Heritage
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;