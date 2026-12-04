
// import React, { useRef } from "react";
// import { Link } from "react-router-dom";
// import { Gift, ArrowRight } from "lucide-react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// gsap.registerPlugin(useGSAP);

// const TickerBar = () => {
//   const tickerRef = useRef(null);

//   useGSAP(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
//       return;
//     }

//     // Ticker entrance animation
//     gsap.from(".ticker-content", {
//       y: -15,
//       opacity: 0,
//       duration: 0.8,
//       ease: "power2.out",
//     });

//     // Gift icon animation
//     gsap.to(".gift-icon", {
//       rotation: 12,
//       duration: 0.8,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });

//     // Arrow animation
//     gsap.to(".ticker-arrow", {
//       x: 4,
//       duration: 0.7,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//     });
//   }, { scope: tickerRef });

//   return (
//     <div
//       ref={tickerRef}
//       className="w-full overflow-hidden bg-[#151515] 
//       border-b border-[#c9a96e]/20 px-3 py-2.5"
//     >
//       <div
//         className="ticker-content flex flex-wrap items-center 
//         justify-center gap-x-3 gap-y-1 text-center"
//       >
//         {/* Offer Text */}
//         <div className="flex items-center justify-center gap-2">
//           <Gift
//             size={19}
//             className="gift-icon shrink-0 text-[#c9a96e]"
//           />

//           <p className="text-[11px] font-medium text-white 
//           sm:text-sm md:text-[15px]">
//             New Client Special: Enjoy{" "}
//             <span className="font-semibold">
//               30% Off
//             </span>{" "}
//             Your First Service
//           </p>
//         </div>

//         {/* Divider */}
//         <span className="hidden h-4 w-px bg-white/30 sm:block" />

//         {/* Booking Button */}
//         <Link
//           to="/booking"
//           className="flex items-center gap-2 text-xs 
//           font-semibold text-[#c9a96e] transition-colors
//           duration-300 hover:text-[#e8d2a5] sm:text-sm"
//         >
//           Book Now

//           <ArrowRight
//             size={17}
//             className="ticker-arrow"
//           />
//         </Link>
//       </div>
//     </div>
//   );
// };

// export default TickerBar;

import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Gift, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const TickerBar = () => {
  const tickerRef = useRef(null);
  const textRef = useRef(null);

  // Ticker messages
  const messages = [
   
    "Experience Luxury at Deluxe Salon",
"Transform Your Look with Expert Stylists",
"Your Beauty, Our Passion",
"Discover a New Level of Personal Care",
"Refresh Your Style, Renew Your Confidence",
"Perfect Hair, Perfect Look, Perfect You",
"Enjoy Premium Beauty and Grooming Services",
"Your Destination for Style and Wellness",
"Make Every Day a Great Hair Day",
"Elevate Your Style with Deluxe Salon",
  ];

  useGSAP(
    () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      // Horizontal slider animation
      const tl = gsap.timeline({
        repeat: -1,
      });

      messages.forEach((_, index) => {
        tl.to(textRef.current, {
          xPercent: -(index + 1) * 100,
          duration: 0.6,
          delay: 2.5,
          ease: "power2.inOut",
        });
      });

      // Reset animation
      tl.set(textRef.current, {
        xPercent: 0,
      });
    },
    { scope: tickerRef }
  );

  return (
    <div
      ref={tickerRef}
      className="w-full overflow-hidden bg-[#151515]
      border-b border-[#c9a96e]/20 px-3 py-2.5"
    >
      <div
        className="flex flex-wrap items-center justify-center
        gap-x-3 gap-y-1 text-center"
      >
        {/* Gift Icon and Animated Text */}
        <div className="flex max-w-full items-center justify-center gap-2">

          {/* Gift Icon */}
          <Gift
            size={19}
            className="shrink-0 text-[#c9a96e]"
            aria-hidden="true"
          />

          {/* Horizontal Text Slider */}
          <div
            className="h-6 w-65 min-w-0 overflow-hidden
            text-[10px] font-medium text-white
            sm:w-92.5 sm:text-sm
            md:w-100 md:text-[15px]"
          >
            <div ref={textRef} className="flex w-full">

              {messages.map((message, index) => (
                <p
                  key={index}
                  className="flex h-6 w-full shrink-0
                  items-center justify-center whitespace-nowrap"
                >
                  <span>{message}</span>
                </p>
              ))}

              {/* Duplicate first message for smooth looping */}
              <p
                aria-hidden="true"
                className="flex h-6 w-full shrink-0
                items-center justify-center whitespace-nowrap"
              >
                <span>{messages[0]}</span>
              </p>

            </div>
          </div>
        </div>

        {/* Divider Line */}
        <span
          aria-hidden="true"
          className="hidden h-4 w-px bg-white/30 sm:block"
        />

        {/* Booking Button */}
        <Link
          to="/booking"
          className="flex shrink-0 items-center gap-2
          text-xs font-semibold text-[#c9a96e]
          transition-colors duration-300
          hover:text-[#e8d2a5] sm:text-sm"
        >
          Book Now

          <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
};

export default TickerBar;