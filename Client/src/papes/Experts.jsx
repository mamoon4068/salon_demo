// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   Scissors,
//   ShieldCheck,
//   Sparkles,
//   Users,
//   CalendarDays,
//   ChevronRight,
// } from "lucide-react";

// // Hero Background

// const heroImage = import.meta.env.VITE_EXPERT_HERO_IMAGE;
// const heroVideo = import.meta.env.VITE_EXPERT_HERO_VIDEO;

// // Expert Categories

// const categories = [
//   "All Experts",
//   "Hair",
//   "Makeup",
//   "Skin",
//   "Nails",
// ];

// // Expert Details

// const experts = [
//   {
//     id: 1,
//     name: "Arjun Sharma",
//     role: "Senior Hair Stylist",
//     category: "Hair",
//     experience: "8 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_1,
//     skills: ["Hair Cutting", "Hair Styling", "Hair Colour"],
//   },
//   {
//     id: 2,
//     name: "Priya Verma",
//     role: "Professional Makeup Artist",
//     category: "Makeup",
//     experience: "6 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_2,
//     skills: ["Bridal Makeup", "Party Makeup", "HD Makeup"],
//   },
//   {
//     id: 3,
//     name: "Anjali Singh",
//     role: "Skin & Beauty Specialist",
//     category: "Skin",
//     experience: "5 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_3,
//     skills: ["Facial", "Skin Care", "Clean Up"],
//   },
//   {
//     id: 4,
//     name: "Rahul Khan",
//     role: "Men's Grooming Expert",
//     category: "Hair",
//     experience: "7 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_4,
//     skills: ["Haircut", "Beard Styling", "Hair Spa"],
//   },
//   {
//     id: 5,
//     name: "Neha Kapoor",
//     role: "Nail Art Specialist",
//     category: "Nails",
//     experience: "4 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_5,
//     skills: ["Nail Art", "Manicure", "Pedicure"],
//   },
//   {
//     id: 6,
//     name: "Simran Kaur",
//     role: "Hair Colour Specialist",
//     category: "Hair",
//     experience: "6 Years",
//     image: import.meta.env.VITE_EXPERT_IMAGE_6,
//     skills: ["Hair Colour", "Highlights", "Hair Treatment"],
//   },
// ];

// // Why Choose Us

// const features = [
//   {
//     icon: Scissors,
//     title: "Experienced Professionals",
//     text: "Skilled experts who understand your style and beauty needs.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Hygiene & Safety",
//     text: "Clean tools, quality products and a comfortable salon environment.",
//   },
//   {
//     icon: Sparkles,
//     title: "Personalised Services",
//     text: "Every service is tailored to your preferences and personality.",
//   },
//   {
//     icon: Users,
//     title: "Friendly Team",
//     text: "A welcoming team that makes every salon visit enjoyable.",
//   },
// ];

// const Experts = () => {
//   const [activeCategory, setActiveCategory] =
//     useState("All Experts");

//   // Filter experts according to category

//   const filteredExperts =
//     activeCategory === "All Experts"
//       ? experts
//       : experts.filter(
//           (expert) => expert.category === activeCategory
//         );

//   return (
//     <main className="w-full bg-[#f8f5ef]">

//       {/* Section 1 - Hero Section */}

//       <section
//         className="relative flex min-h-105 items-center
//         justify-center bg-[#151515] bg-cover bg-center
//         px-5 py-20 text-center md:min-h-125"
//         style={{
//           backgroundImage: heroImage
//             ? `url("${heroImage}")`
//             : undefined,
//         }}
//       >
//         {heroVideo && (
//           <div className="pointer-events-none absolute inset-0 [clip-path:inset(0)] motion-reduce:hidden">
//             <video
//               src={heroVideo}
//               poster={heroImage}
//               autoPlay
//               muted
//               loop
//               playsInline
//               aria-hidden="true"
//               className="fixed inset-0 h-full w-full object-cover"
//             />
//           </div>
//         )}

//         {/* Background Overlay */}

//         <div className="absolute inset-0 bg-black/65" />

//         <div className="relative z-10 max-w-3xl text-white">

//           <span className="text-xs font-medium uppercase
//           tracking-[4px] text-[#c9a96e] sm:text-sm">
//             The People Behind Your Beauty
//           </span>

//           <h1 className="mt-5 font-serif text-5xl
//           leading-tight sm:text-6xl lg:text-7xl">
//             Meet Our{" "}
//             <span className="italic text-[#c9a96e]">
//               Experts
//             </span>
//           </h1>

//           <p className="mx-auto mt-5 max-w-xl text-sm
//           leading-relaxed text-white/80 sm:text-base">
//             From a fresh haircut to your special-day makeover,
//             our talented team is here to help you look and
//             feel your best.
//           </p>

//           <Link
//             to="/booking"
//             className="mt-8 inline-flex items-center gap-3
//             rounded-sm bg-[#c9a96e] px-7 py-3.5 text-sm
//             font-semibold text-[#151515] transition-colors
//             hover:bg-white"
//           >
//             Book an Appointment
//             <ArrowRight size={18} />
//           </Link>

//           {/* Breadcrumb */}

//           <div className="mt-8 flex items-center justify-center
//           gap-2 text-sm text-white/70">

//             {/* <Link to="/" className="hover:text-[#c9a96e]">
//               Home
//             </Link> */}

//             {/* <ChevronRight size={15} /> */}

//             {/* <span className="text-[#c9a96e]">
//               Our Experts
//             </span> */}

//           </div>

//         </div>
//       </section>


//       {/* Section 2 - Expert Team */}

//       <section className="mx-auto max-w-7xl px-5
//       py-14 md:px-8 md:py-20">

//         {/* Section Heading */}

//         <div className="mx-auto max-w-2xl text-center">

//           <span className="text-xs font-semibold uppercase
//           tracking-[3px] text-[#99763f]">
//             Our Talented Team
//           </span>

//           <h2 className="mt-3 font-serif text-4xl
//           text-[#151515] md:text-5xl">
//             Find Your Beauty Expert
//           </h2>

//           <div className="mx-auto mt-4 h-px w-16
//           bg-[#c9a96e]" />

//           <p className="mt-4 text-sm leading-relaxed
//           text-neutral-600 md:text-base">
//             Meet the professionals who bring creativity,
//             experience and personal care to every service.
//           </p>

//         </div>


//         {/* Category Filter Buttons */}

//         <div className="my-9 flex flex-wrap items-center
//         justify-center gap-3">

//           {categories.map((category) => (
//             <button
//               key={category}
//               type="button"
//               aria-pressed={activeCategory === category}
//               onClick={() => setActiveCategory(category)}
//               className={`cursor-pointer rounded-sm border
//               px-5 py-2.5 text-sm transition-colors
//               duration-300 ${
//                 activeCategory === category
//                   ? "border-[#151515] bg-[#151515] text-white"
//                   : "border-[#c9a96e]/50 text-neutral-700 hover:bg-[#c9a96e]/20"
//               }`}
//             >
//               {category}
//             </button>
//           ))}

//         </div>


//         {/* Expert Cards */}

//         <div className="grid grid-cols-1 gap-7
//         sm:grid-cols-2 lg:grid-cols-3">

//           {filteredExperts.map((expert) => (
//             <article
//               key={expert.id}
//               className="group overflow-hidden rounded-lg
//               border border-[#c9a96e]/20 bg-white
//               transition-shadow duration-300 hover:shadow-xl"
//             >

//               {/* Expert Image */}

//               <div className="relative h-85
//               overflow-hidden bg-[#e8e0d3]">

//                 {expert.image ? (
//                   <img
//                     src={expert.image}
//                     alt={expert.name}
//                     loading="lazy"
//                     decoding="async"
//                     className="h-full w-full object-cover
//                     object-top transition-transform
//                     duration-700 group-hover:scale-105"
//                   />
//                 ) : (
//                   <div className="flex h-full items-center
//                   justify-center">
//                     <Users
//                       size={65}
//                       strokeWidth={1}
//                       className="text-[#99763f]"
//                     />
//                   </div>
//                 )}

//                 {/* Experience Badge */}

//                 <span className="absolute left-4 top-4
//                 rounded-sm bg-[#151515]/90 px-3 py-2
//                 text-xs font-medium text-[#c9a96e]">
//                   {expert.experience} Experience
//                 </span>

//                 <div className="absolute bottom-0 left-0
//                 right-0 bg-linear-to-t from-black/80
//                 to-transparent px-5 pb-5 pt-12">

//                   <span className="text-xs uppercase
//                   tracking-[2px] text-[#c9a96e]">
//                     {expert.category} Expert
//                   </span>

//                 </div>

//               </div>


//               {/* Expert Information */}

//               <div className="p-5">

//                 <h3 className="font-serif text-2xl
//                 text-[#151515]">
//                   {expert.name}
//                 </h3>

//                 <p className="mt-1 text-sm
//                 text-[#99763f]">
//                   {expert.role}
//                 </p>

//                 {/* Expert Skills */}

//                 <div className="my-5 flex flex-wrap gap-2">

//                   {expert.skills.map((skill) => (
//                     <span
//                       key={skill}
//                       className="rounded-sm bg-[#f8f5ef]
//                       px-3 py-1.5 text-xs text-neutral-600"
//                     >
//                       {skill}
//                     </span>
//                   ))}

//                 </div>

//                 {/* Book Expert Button */}

//                 <Link
//                   to={`/booking?expert=${expert.id}`}
//                   className="flex w-full items-center
//                   justify-center gap-2 rounded-sm
//                   bg-[#151515] px-5 py-3 text-sm
//                   font-medium text-white transition-colors
//                   duration-300 hover:bg-[#c9a96e]
//                   hover:text-[#151515]"
//                 >
//                   <CalendarDays size={17} />
//                   Book Appointment
//                   <ArrowRight size={17} />
//                 </Link>

//               </div>

//             </article>
//           ))}

//         </div>

//       </section>


//       {/* Section 3 - Why Choose Our Experts */}

//       <section className="bg-[#151515] px-5 py-14
//       text-white md:px-8 md:py-20">

//         <div className="mx-auto max-w-7xl">

//           <div className="mx-auto max-w-2xl text-center">

//             <span className="text-xs uppercase
//             tracking-[3px] text-[#c9a96e]">
//               The Deluxe Experience
//             </span>

//             <h2 className="mt-3 font-serif text-4xl
//             md:text-5xl">
//               Why Choose Our Experts?
//             </h2>

//             <p className="mt-4 text-sm leading-relaxed
//             text-white/65 md:text-base">
//               We believe great salon experiences begin
//               with skilled hands and genuine care.
//             </p>

//           </div>

//           <div className="mt-10 grid grid-cols-1 gap-5
//           sm:grid-cols-2 lg:grid-cols-4">

//             {features.map(({ icon: Icon, title, text }) => (
//               <div
//                 key={title}
//                 className="group rounded-md border
//                 border-white/15 bg-white/5 p-6
//                 transition-colors duration-300
//                 hover:border-[#c9a96e]"
//               >

//                 <div className="mb-5 flex h-12 w-12
//                 items-center justify-center rounded-full
//                 border border-[#c9a96e]/40
//                 bg-[#c9a96e]/10">

//                   <Icon
//                     size={24}
//                     strokeWidth={1.5}
//                     className="text-[#c9a96e]"
//                   />

//                 </div>

//                 <h3 className="mb-3 font-serif text-xl">
//                   {title}
//                 </h3>

//                 <p className="text-sm leading-relaxed
//                 text-white/65">
//                   {text}
//                 </p>

//               </div>
//             ))}

//           </div>

//         </div>

//       </section>


//       {/* Section 4 - Appointment CTA */}

//       <section className="bg-[#f8f5ef] px-5 py-14
//       md:px-8 md:py-20">

//         <div className="mx-auto flex max-w-7xl flex-col
//         items-center justify-between gap-7 rounded-lg
//         border border-[#c9a96e]/50 bg-white p-7
//         text-center md:flex-row md:p-12 md:text-left">

//           <div className="max-w-2xl">

//             <span className="text-xs font-semibold
//             uppercase tracking-[3px] text-[#99763f]">
//               Your Style, Your Choice
//             </span>

//             <h2 className="mt-3 font-serif text-3xl
//             text-[#151515] md:text-4xl">
//               Ready for Your Next Look?
//             </h2>

//             <p className="mt-3 text-sm leading-relaxed
//             text-neutral-600 md:text-base">
//               Choose your favourite expert and book
//               a salon appointment at a time that
//               works for you.
//             </p>

//           </div>

//           <Link
//             to="/booking"
//             className="inline-flex shrink-0 items-center
//             justify-center gap-3 rounded-sm
//             bg-[#151515] px-7 py-4 text-sm
//             font-medium text-white transition-colors
//             hover:bg-[#c9a96e] hover:text-[#151515]"
//           >
//             <CalendarDays size={19} />
//             Book Your Appointment
//             <ArrowRight size={18} />
//           </Link>

//         </div>

//       </section>

//     </main>
//   );
// };

// export default Experts;


import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Scissors,
  ShieldCheck,
  Sparkles,
  Users,
  CalendarDays,
} from "lucide-react";

gsap.registerPlugin(useGSAP);

// Hero Background

const heroImage = import.meta.env.VITE_EXPERT_HERO_IMAGE;
const heroVideo = import.meta.env.VITE_EXPERT_HERO_VIDEO;

// Expert Categories

const categories = [
  "All Experts",
  "Hair",
  "Makeup",
  "Skin",
  "Nails",
];

// Expert Details

const experts = [
  {
    id: 1,
    name: "Arjun Sharma",
    role: "Senior Hair Stylist",
    category: "Hair",
    experience: "8 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_1,
    skills: ["Hair Cutting", "Hair Styling", "Hair Colour"],
  },
  {
    id: 2,
    name: "Priya Verma",
    role: "Professional Makeup Artist",
    category: "Makeup",
    experience: "6 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_2,
    skills: ["Bridal Makeup", "Party Makeup", "HD Makeup"],
  },
  {
    id: 3,
    name: "Anjali Singh",
    role: "Skin & Beauty Specialist",
    category: "Skin",
    experience: "5 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_3,
    skills: ["Facial", "Skin Care", "Clean Up"],
  },
  {
    id: 4,
    name: "Rahul Khan",
    role: "Men's Grooming Expert",
    category: "Hair",
    experience: "7 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_4,
    skills: ["Haircut", "Beard Styling", "Hair Spa"],
  },
  {
    id: 5,
    name: "Neha Kapoor",
    role: "Nail Art Specialist",
    category: "Nails",
    experience: "4 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_5,
    skills: ["Nail Art", "Manicure", "Pedicure"],
  },
  {
    id: 6,
    name: "Simran Kaur",
    role: "Hair Colour Specialist",
    category: "Hair",
    experience: "6 Years",
    image: import.meta.env.VITE_EXPERT_IMAGE_6,
    skills: ["Hair Colour", "Highlights", "Hair Treatment"],
  },
];

// Why Choose Us

const features = [
  {
    icon: Scissors,
    title: "Experienced Professionals",
    text: "Skilled experts who understand your style and beauty needs.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    text: "Clean tools, quality products and a comfortable salon environment.",
  },
  {
    icon: Sparkles,
    title: "Personalised Services",
    text: "Every service is tailored to your preferences and personality.",
  },
  {
    icon: Users,
    title: "Friendly Team",
    text: "A welcoming team that makes every salon visit enjoyable.",
  },
];

const Experts = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const [activeCategory, setActiveCategory] =
    useState("All Experts");

  const teamRef = useRef(null);

  // Animate cards whenever the selected category changes.
  const { contextSafe } = useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.fromTo(
      "[data-expert-card]",
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: "power2.out",
      }
    );
  }, {
    scope: teamRef,
    dependencies: [activeCategory],
    revertOnUpdate: true,
  });

  const canHover = (event) =>
    event.pointerType === "mouse" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Category button hover.
  const handleCategoryHover = contextSafe((event, entering) => {
    if (!canHover(event)) return;

    gsap.to(event.currentTarget, {
      y: entering ? -3 : 0,
      duration: 0.22,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  // Card hover. Existing CSS image zoom and shadow stay unchanged.
  const handleCardHover = contextSafe((event, entering) => {
    if (!canHover(event)) return;

    gsap.to(event.currentTarget, {
      scale: entering ? 1.015 : 1,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  });

  // Filter experts according to category

  const filteredExperts =
    activeCategory === "All Experts"
      ? experts
      : experts.filter(
          (expert) => expert.category === activeCategory
        );

  return (
    <main className="w-full bg-[#f8f5ef]">

      {/* Section 1 - Hero Section */}

      <section
        className="relative flex min-h-105 items-center
        justify-center bg-[#151515] bg-cover bg-center
        px-5 py-20 text-center md:min-h-125"
        style={{
          backgroundImage: heroImage
            ? `url("${heroImage}")`
            : undefined,
        }}
      >
        {heroVideo && (
          <div className="pointer-events-none absolute inset-0 [clip-path:inset(0)] motion-reduce:hidden">
            <video
              src={heroVideo}
              poster={heroImage}
              autoPlay
              muted
              loop
              playsInline
              aria-hidden="true"
              className="fixed inset-0 h-full w-full object-cover"
            />
          </div>
        )}

        {/* Background Overlay */}

        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10 max-w-3xl text-white">

          <span className="text-xs font-medium uppercase
          tracking-[4px] text-[#c9a96e] sm:text-sm">
            The People Behind Your Beauty
          </span>

          <h1 className="mt-5 font-serif text-5xl
          leading-tight sm:text-6xl lg:text-7xl">
            Meet Our{" "}
            <span className="italic text-[#c9a96e]">
              Experts
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm
          leading-relaxed text-white/80 sm:text-base">
            From a fresh haircut to your special-day makeover,
            our talented team is here to help you look and
            feel your best.
          </p>

          <Link
            to="/booking"
            className="mt-8 inline-flex items-center gap-3
            rounded-sm bg-[#c9a96e] px-7 py-3.5 text-sm
            font-semibold text-[#151515] transition-colors
            hover:bg-white"
          >
            Book an Appointment
            <ArrowRight size={18} />
          </Link>

          {/* Breadcrumb */}

          <div className="mt-8 flex items-center justify-center
          gap-2 text-sm text-white/70">

            {/* <Link to="/" className="hover:text-[#c9a96e]">
              Home
            </Link> */}

            {/* <ChevronRight size={15} /> */}

            {/* <span className="text-[#c9a96e]">
              Our Experts
            </span> */}

          </div>

        </div>
      </section>


      {/* Section 2 - Expert Team */}

      <section ref={teamRef} className="mx-auto max-w-7xl px-5
      py-14 md:px-8 md:py-20">

        {/* Section Heading */}

        <div className="mx-auto max-w-2xl text-center">

          <span className="text-xs font-semibold uppercase
          tracking-[3px] text-[#99763f]">
            Our Talented Team
          </span>

          <h2 className="mt-3 font-serif text-4xl
          text-[#151515] md:text-5xl">
            Find Your Beauty Expert
          </h2>

          <div className="mx-auto mt-4 h-px w-16
          bg-[#c9a96e]" />

          <p className="mt-4 text-sm leading-relaxed
          text-neutral-600 md:text-base">
            Meet the professionals who bring creativity,
            experience and personal care to every service.
          </p>

        </div>


        {/* Category Filter Buttons */}

        <div className="my-9 flex flex-wrap items-center
        justify-center gap-3">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              onPointerEnter={(event) => handleCategoryHover(event, true)}
              onPointerLeave={(event) => handleCategoryHover(event, false)}
              className={`cursor-pointer rounded-sm border
              px-5 py-2.5 text-sm transition-colors
              duration-300 ${
                activeCategory === category
                  ? "border-[#151515] bg-[#151515] text-white"
                  : "border-[#c9a96e]/50 text-neutral-700 hover:bg-[#c9a96e]/20"
              }`}
            >
              {category}
            </button>
          ))}

        </div>


        {/* Expert Cards */}

        <div className="grid grid-cols-1 gap-7
        sm:grid-cols-2 lg:grid-cols-3">

          {filteredExperts.map((expert) => (
            <article
              key={expert.id}
              data-expert-card
              onPointerEnter={(event) => handleCardHover(event, true)}
              onPointerLeave={(event) => handleCardHover(event, false)}
              className="group overflow-hidden rounded-lg
              border border-[#c9a96e]/20 bg-white
              transition-shadow duration-300 hover:shadow-xl"
            >

              {/* Expert Image */}

              <div className="relative h-85
              overflow-hidden bg-[#e8e0d3]">

                {expert.image ? (
                  <img
                    src={expert.image}
                    alt={expert.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover
                    object-top transition-transform
                    duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center
                  justify-center">
                    <Users
                      size={65}
                      strokeWidth={1}
                      className="text-[#99763f]"
                    />
                  </div>
                )}

                {/* Experience Badge */}

                <span className="absolute left-4 top-4
                rounded-sm bg-[#151515]/90 px-3 py-2
                text-xs font-medium text-[#c9a96e]">
                  {expert.experience} Experience
                </span>

                <div className="absolute bottom-0 left-0
                right-0 bg-linear-to-t from-black/80
                to-transparent px-5 pb-5 pt-12">

                  <span className="text-xs uppercase
                  tracking-[2px] text-[#c9a96e]">
                    {expert.category} Expert
                  </span>

                </div>

              </div>


              {/* Expert Information */}

              <div className="p-5">

                <h3 className="font-serif text-2xl
                text-[#151515]">
                  {expert.name}
                </h3>

                <p className="mt-1 text-sm
                text-[#99763f]">
                  {expert.role}
                </p>

                {/* Expert Skills */}

                <div className="my-5 flex flex-wrap gap-2">

                  {expert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-sm bg-[#f8f5ef]
                      px-3 py-1.5 text-xs text-neutral-600"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

                {/* Book Expert Button */}

                <Link
                  to={`/booking?expert=${expert.id}`}
                  className="flex w-full items-center
                  justify-center gap-2 rounded-sm
                  bg-[#151515] px-5 py-3 text-sm
                  font-medium text-white transition-colors
                  duration-300 hover:bg-[#c9a96e]
                  hover:text-[#151515]"
                >
                  <CalendarDays size={17} />
                  Book Appointment
                  <ArrowRight size={17} />
                </Link>

              </div>

            </article>
          ))}

        </div>

      </section>


      {/* Section 3 - Why Choose Our Experts */}

      <section className="bg-[#151515] px-5 py-14
      text-white md:px-8 md:py-20">

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs uppercase
            tracking-[3px] text-[#c9a96e]">
              The Deluxe Experience
            </span>

            <h2 className="mt-3 font-serif text-4xl
            md:text-5xl">
              Why Choose Our Experts?
            </h2>

            <p className="mt-4 text-sm leading-relaxed
            text-white/65 md:text-base">
              We believe great salon experiences begin
              with skilled hands and genuine care.
            </p>

          </div>

          <div className="mt-10 grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-4">

            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-md border
                border-white/15 bg-white/5 p-6
                transition-colors duration-300
                hover:border-[#c9a96e]"
              >

                <div className="mb-5 flex h-12 w-12
                items-center justify-center rounded-full
                border border-[#c9a96e]/40
                bg-[#c9a96e]/10">

                  <Icon
                    size={24}
                    strokeWidth={1.5}
                    className="text-[#c9a96e]"
                  />

                </div>

                <h3 className="mb-3 font-serif text-xl">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed
                text-white/65">
                  {text}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* Section 4 - Appointment CTA */}

      <section className="bg-[#f8f5ef] px-5 py-14
      md:px-8 md:py-20">

        <div className="mx-auto flex max-w-7xl flex-col
        items-center justify-between gap-7 rounded-lg
        border border-[#c9a96e]/50 bg-white p-7
        text-center md:flex-row md:p-12 md:text-left">

          <div className="max-w-2xl">

            <span className="text-xs font-semibold
            uppercase tracking-[3px] text-[#99763f]">
              Your Style, Your Choice
            </span>

            <h2 className="mt-3 font-serif text-3xl
            text-[#151515] md:text-4xl">
              Ready for Your Next Look?
            </h2>

            <p className="mt-3 text-sm leading-relaxed
            text-neutral-600 md:text-base">
              Choose your favourite expert and book
              a salon appointment at a time that
              works for you.
            </p>

          </div>

          <Link
            to="/booking"
            className="inline-flex shrink-0 items-center
            justify-center gap-3 rounded-sm
            bg-[#151515] px-7 py-4 text-sm
            font-medium text-white transition-colors
            hover:bg-[#c9a96e] hover:text-[#151515]"
          >
            <CalendarDays size={19} />
            Book Your Appointment
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
};

export default Experts;