
import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Gift, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const TickerBar = () => {
  const tickerRef = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    // Ticker entrance animation
    gsap.from(".ticker-content", {
      y: -15,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    });

    // Gift icon animation
    gsap.to(".gift-icon", {
      rotation: 12,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Arrow animation
    gsap.to(".ticker-arrow", {
      x: 4,
      duration: 0.7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, { scope: tickerRef });

  return (
    <div
      ref={tickerRef}
      className="w-full overflow-hidden bg-[#151515] 
      border-b border-[#c9a96e]/20 px-3 py-2.5"
    >
      <div
        className="ticker-content flex flex-wrap items-center 
        justify-center gap-x-3 gap-y-1 text-center"
      >
        {/* Offer Text */}
        <div className="flex items-center justify-center gap-2">
          <Gift
            size={19}
            className="gift-icon shrink-0 text-[#c9a96e]"
          />

          <p className="text-[11px] font-medium text-white 
          sm:text-sm md:text-[15px]">
            New Client Special: Enjoy{" "}
            <span className="font-semibold">
              30% Off
            </span>{" "}
            Your First Service
          </p>
        </div>

        {/* Divider */}
        <span className="hidden h-4 w-px bg-white/30 sm:block" />

        {/* Booking Button */}
        <Link
          to="/booking"
          className="flex items-center gap-2 text-xs 
          font-semibold text-[#c9a96e] transition-colors
          duration-300 hover:text-[#e8d2a5] sm:text-sm"
        >
          Book Now

          <ArrowRight
            size={17}
            className="ticker-arrow"
          />
        </Link>
      </div>
    </div>
  );
};

export default TickerBar;
