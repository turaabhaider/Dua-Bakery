import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "../data/bakeryData";
import { InstagramIcon, FacebookIcon } from "./SocialIcons";

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#51324F] text-[#FFF8F0]/90 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FFF8F0]/15">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="font-serif text-3xl font-semibold text-[#FFF8F0]">
              Dua Bakery
            </h3>
            <p className="text-sm text-[#FFF8F0]/75 leading-relaxed">
              Handcrafted cheesecakes, traditional Albanian and Greek desserts,
              custom cakes, and mini pastries made with love in Columbus, Ohio.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#E9DDF5]">
              <MapPin size={14} /> {CONTACT_INFO.location}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-serif text-xl text-[#FFF8F0] mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FFF8F0]/75 hover:text-[#E9DDF5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-xl text-[#FFF8F0] mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-[#FFF8F0]/75 hover:text-[#E9DDF5] transition-colors"
                >
                  <Phone size={15} /> {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2 text-[#FFF8F0]/75 hover:text-[#E9DDF5] transition-colors"
                >
                  <Mail size={15} /> {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-serif text-xl text-[#FFF8F0] mb-4">Follow Us</h4>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FFF8F0]/75 hover:text-[#E9DDF5] transition-colors"
              >
                <InstagramIcon size={16} /> {CONTACT_INFO.instagramHandle}
              </a>
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FFF8F0]/75 hover:text-[#E9DDF5] transition-colors"
              >
                <FacebookIcon size={16} /> {CONTACT_INFO.facebookName}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFF8F0]/65">
          <p>© {new Date().getFullYear()} Dua Bakery. All rights reserved.</p>
          <p className="text-[#E9DDF5]/80">Prototype by Dixio for Dua Bakery</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;