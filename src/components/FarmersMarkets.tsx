import React from "react";
import { MapPin } from "lucide-react";
import { CONTACT_INFO, FARMERS_MARKETS } from "../data/bakeryData";
import { InstagramIcon } from "./SocialIcons";

const FarmersMarkets: React.FC = () => {
  return (
    <section
      id="find-us"
      className="py-20 lg:py-28 bg-[#E8D8C5]/35 border-y border-[#E8D8C5]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase tracking-[0.22em] text-[#A66A91] font-semibold">
            Farmers Markets
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold text-[#51324F]">
            Find Us Around Columbus.
          </h2>
          <p className="text-base text-[#59443B]/85">
            Stop by and say hello at our local farmers markets in{" "}
            <strong className="text-[#51324F] font-semibold">
              {CONTACT_INFO.location}
            </strong>
            . Please check our social media for current market dates, schedules,
            and availability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10">
          {FARMERS_MARKETS.map((market) => (
            <div
              key={market.name}
              className="rounded-3xl bg-[#FFF8F0] p-8 border border-[#E8D8C5] shadow-soft flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#E9DDF5] text-[#51324F] flex items-center justify-center">
                <MapPin size={22} />
              </div>
              <h3 className="text-2xl font-semibold text-[#51324F]">
                {market.name}
              </h3>
              <p className="text-xs uppercase tracking-wider text-[#A66A91] font-semibold">
                {market.city}
              </p>
              <p className="text-sm text-[#59443B]/85 leading-relaxed">
                {market.note}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={CONTACT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#51324F] text-[#FFF8F0] text-sm font-medium hover:bg-[#A66A91] transition-colors shadow-soft"
          >
            <InstagramIcon size={18} />
            Follow Us for Market Updates
          </a>
        </div>
      </div>
    </section>
  );
};

export default FarmersMarkets;