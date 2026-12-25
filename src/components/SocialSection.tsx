import React from "react";
import { CONTACT_INFO, SOCIAL_POSTS } from "../data/bakeryData";
import { InstagramIcon, FacebookIcon } from "./SocialIcons";

const SocialSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#E9DDF5]/45 border-t border-[#E8D8C5]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-3">
          <h2 className="text-4xl sm:text-5xl font-semibold text-[#51324F]">
            A Little Purple Magic 💜
          </h2>
          <p className="text-base text-[#59443B]/85">
            Follow along for cheesecake creations, behind-the-scenes baking, and
            farmers market updates.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {SOCIAL_POSTS.map((post) => (
            <a
              key={post.id}
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden aspect-square bg-[#E8D8C5] shadow-soft"
            >
              <img
                src={post.image}
                alt={post.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#51324F]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-[#FFF8F0]">
                <InstagramIcon size={28} />
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium hover:bg-[#A66A91] transition-colors shadow-soft"
          >
            <InstagramIcon size={18} />
            Instagram {CONTACT_INFO.instagramHandle}
          </a>
          <a
            href={CONTACT_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#51324F]/30 bg-[#FFF8F0] text-[#51324F] text-sm font-medium hover:bg-[#E9DDF5] transition-colors"
          >
            <FacebookIcon size={18} />
            Facebook {CONTACT_INFO.facebookName}
          </a>
        </div>
      </div>
    </section>
  );
};

export default SocialSection;