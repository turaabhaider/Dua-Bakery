import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS } from "../data/bakeryData";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-full px-5 sm:px-8 py-3 flex items-center justify-between transition-all duration-300 border ${
          scrolled
            ? "bg-[#FFF8F0]/95 backdrop-blur-md border-[#E8D8C5] shadow-pill"
            : "bg-[#FFF8F0]/85 backdrop-blur-sm border-white/80 shadow-soft"
        }`}
      >
        {/* Brand Wordmark */}
        <a href="#home" className="flex flex-col leading-none group">
          <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#51324F]">
            Dua Bakery
          </span>
          <span className="text-[9px] uppercase tracking-[0.26em] text-[#59443B]/70 font-semibold mt-0.5">
            Columbus, Ohio
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-2" aria-label="Main navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                idx === 0
                  ? "bg-[#E9DDF5]/80 text-[#51324F]"
                  : "text-[#59443B] hover:text-[#51324F] hover:bg-[#E9DDF5]/40"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium hover:bg-[#A66A91] transition-colors shadow-soft"
          >
            Custom Orders
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-full text-[#51324F] hover:bg-[#E9DDF5]/60 transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden pointer-events-auto max-w-7xl mx-auto mt-3 rounded-3xl bg-[#FFF8F0] border border-[#E8D8C5] shadow-card p-6 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium text-[#51324F] hover:text-[#A66A91] py-1.5 border-b border-[#E8D8C5]/40"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 text-center px-5 py-3 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium"
            >
              Custom Orders
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;