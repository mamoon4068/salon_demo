import { useEffect, useRef, useState } from "react";
import { ArrowRight, CalendarDays, Scissors, Sparkles, Heart, ShieldCheck, Crown, Users, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const heroVideo = import.meta.env.VITE_HOME_HERO_VIDEO;
const heroPoster = import.meta.env.VITE_HOME_HERO_POSTER;
const hairCuttingImage = import.meta.env.VITE_HOME_HAIR_CUTTING_STYLE;
const skinFacialImage = import.meta.env.VITE_HOME_SKIN_FACIAL;
const makeupBridalImage = import.meta.env.VITE_HOME_MAKUPE_BRIDAL;
const spaWellnessImage = import.meta.env.VITE_HOME_SPA_WELLNESS;
const manicurePedicureImage = import.meta.env.VITE_HOME_MANICURE_PEDICURE;
const hairColoringImage = import.meta.env.VITE_HOME_HAIR_COLORING;
// SALON IMAGE
const salonImage = import.meta.env.VITE_HOME_SALON_IMAGE;

const hairStylistImage = import.meta.env.VITE_HOME_HAIRSTYLE;
const beautySpecialistImage = import.meta.env.VITE_HOME_BEAUTYSPECILIST;
const makeupArtistImage = import.meta.env.VITE_HOME_MACKUPARTIST;

const HomeHero = ({ header, children }) => {
  const videoRef = useRef(null);
  const [reduceMotion, setReduceMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const update = (e) => setReduceMotion(e.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const showVideo = heroVideo && !reduceMotion;
  const toggleVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };
  return (
    <div className="relative isolate">
      {/* Fixed Video Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden bg-[#151515]">
        {showVideo ? (
          <video
            ref={videoRef}
            src={heroVideo}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            // onPlay={() => setPlaying(true)}
            // onPause={() => setPlaying(false)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          heroPoster && (
            <img
              src={heroPoster}
              alt=""
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )
        )}
        {/* Dark Overlay */}
        <div
          className="pointer-events-none absolute inset-0 
          bg-linear-to-r from-black/90 via-black/55 to-black/20"
        />
        {/* Video Play / Pause Button */}
        {/* {showVideo && (
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute bottom-6 right-6 z-20 rounded-full
            border border-white/50 bg-black/40 p-3 text-white
            transition-colors hover:bg-[#92703a]"
          >
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
        )} */}
      </div>
      <div className="relative flex min-h-svh flex-col">
        {header}
        <section className="pointer-events-none relative z-10 flex flex-1">
        <div
          className="mx-auto flex w-full max-w-7xl
          items-center px-5 py-16 sm:px-8 lg:px-12"
        >
          <div className="max-w-2xl">
            {/* Small Heading */}
            <span
              className="text-[11px] font-semibold uppercase
              tracking-[4px] text-[#e5c58c] sm:text-sm"
            >
              Welcome to Deluxe Salon
            </span>
            {/* Main Heading */}
            <h1
              className="mt-5 font-serif text-5xl leading-[1.1]
              font-medium text-white sm:text-6xl
              lg:text-7xl xl:text-8xl"
            >
              Beauty Begins

              <span className="block italic text-[#c9a96e]">
                With You.
              </span>
            </h1>
            {/* Paragraph */}
            <p
              className="mt-6 max-w-xl text-sm leading-relaxed
              text-white/85 sm:text-base md:text-lg"
            >
              Discover a place where beauty meets comfort.
              Enjoy expert hair styling, personalised beauty
              treatments and a little luxury in every visit.
            </p>
            {/* Buttons */}
            <div
              className="mt-8 flex flex-col gap-3 
              sm:flex-row sm:gap-4"
            >
              <Link
                to="/booking"
                className="pointer-events-auto flex items-center
                justify-center gap-2 rounded-md bg-linear-to-r
                from-[#e2c58e] to-[#b99a60] px-6 py-3.5
                text-sm font-semibold text-[#171717]
                transition-colors hover:from-[#c9a96e]
                hover:to-[#a58145]"
              >
                <CalendarDays size={19} />
                Book Appointment
              </Link>

              <a
                href="#services"
                className="pointer-events-auto flex items-center
                justify-center gap-2 rounded-md border
                border-white/70 px-6 py-3.5 text-sm
                font-medium text-white transition-colors
                hover:bg-white hover:text-black"
              >
                Explore Services
                <ArrowRight size={18} />
              </a>
            </div>

          </div>
        </div>
        </section>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
};

const env = import.meta.env;

// Services Data
const services = [
  {
    title: "Hair Cutting & Styling",
    image: hairCuttingImage,
    text: "Find a fresh look that suits your personality.",
    path: "/services/hair",
  },
  {
    title: "Skin & Facial",
    image: skinFacialImage,
    text: "Give your skin the care and attention it deserves.",
    path: "/services/skin",
  },
  {
    title: "Makeup & Bridal",
    image: makeupBridalImage,
    text: "Feel confident and beautiful on your special day.",
    path: "/services/makeup",
  },
  {
    title: "Spa & Wellness",
    image: spaWellnessImage,
    text: "Take a moment to relax, refresh and recharge.",
    path: "/services/spawellness",
  },
  {
    title: "Manicure & Pedicure",
    image: manicurePedicureImage,
    text: "Thoughtful care for beautiful hands and feet.",
    path: "/services/nails",
  },
  {
    title: "Hair Coloring",
    image: hairColoringImage,
    text: "Explore shades that complement your natural beauty.",
    path: "/services/hair-color",
  },
];

// Reusable Section Heading
const SectionHeading = ({ label, title, text }) => (
  <div className="mx-auto mb-10 max-w-2xl text-center">
    <span className="text-xs font-semibold uppercase 
    tracking-[3px] text-[#92703a]">
      {label}
    </span>

    <h2 className="mt-3 font-serif text-3xl 
    text-[#171717] sm:text-4xl lg:text-5xl">
      {title}
    </h2>

    {text && (
      <p className="mt-4 text-sm leading-relaxed 
      text-[#666666] sm:text-base">
        {text}
      </p>
    )}
  </div>
);

// Reusable Image Component
const SalonImage = ({ src, alt, className = "" }) => (
  <div className={`relative overflow-hidden bg-[#e9dfcf] ${className}`}>
    {src ? (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover
        transition-transform duration-500
        motion-safe:group-hover:scale-105"
      />
    ) : (
      <div className="flex h-full items-center justify-center">
        <Scissors className="text-[#a58145]" size={34} />
      </div>
    )}
  </div>
);

// Reusable Gold Button
const GoldButton = ({ to, children }) => (
  <Link
    to={to}
    className="inline-flex items-center justify-center gap-2
    rounded-md bg-[#92703a] px-6 py-3 text-sm
    font-semibold text-white transition-colors
    hover:bg-[#76572a]"
  >
    {children}
    <ArrowRight size={18} />
  </Link>
);


// SECTION 02 — OUR SERVICES

export const ServicesSection = () => (
  <section
    id="services"
    className="scroll-mt-5 bg-[#faf7f2] px-5 py-8 md:py-12"
  >
    <div className="mx-auto max-w-7xl">

      <SectionHeading
        label="Our Services"
        title="A Little Luxury for Every Look"
        text="From everyday styling to special occasions, discover beauty services designed around you."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Link
            key={service.path}
            to={service.path}
            className="group overflow-hidden rounded-xl
            border border-[#e7ded0] bg-white
            transition-shadow hover:shadow-lg"
          >
            <SalonImage
              src={service.image}
              alt={service.title}
              className="aspect-4/3"
            />

            <div className="p-5">
              <h3 className="font-serif text-2xl text-[#171717]">
                {service.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                {service.text}
              </p>

              <span className="mt-4 flex items-center gap-2
              text-sm font-semibold text-[#92703a]">
                Explore Service
                <ArrowRight size={17} />
              </span>
            </div>
          </Link>
        ))}
      </div>

    </div>
  </section>
);


// SECTION 03 — ABOUT US

export const AboutSection = () => (
  <section className="bg-white px-5 py-8 md:py-12">
    <div className="mx-auto grid max-w-7xl items-center
    gap-10 lg:grid-cols-2 lg:gap-16">

      <SalonImage
        src={salonImage}
        alt="Deluxe Salon interior"
        className="aspect-5/4 rounded-xl"
      />

      <div>
        <span className="text-xs font-semibold uppercase 
        tracking-[3px] text-[#92703a]">
          About Deluxe Salon
        </span>

        <h2 className="mt-4 font-serif text-4xl 
        leading-tight text-[#171717] lg:text-5xl">
          More Than a Salon.
          <span className="block italic text-[#a58145]">
            A Place for You.
          </span>
        </h2>

        <p className="mt-5 leading-relaxed text-[#666666]">
          At Deluxe Salon, beauty is about feeling comfortable,
          confident and truly yourself. We believe every visit
          should be a moment to relax and enjoy personal care.
        </p>

        <p className="mt-4 leading-relaxed text-[#666666]">
          Whether you want a new hairstyle, a refreshing facial
          or a special occasion makeover, we are here to help
          you find a look you love.
        </p>

        <div className="mt-7">
          <GoldButton to="/about">
            More About Us
          </GoldButton>
        </div>
      </div>

    </div>
  </section>
);


// SECTION 04 — WHY CHOOSE US

const features = [
  {
    icon: Scissors,
    title: "Professional Styling",
    text: "Thoughtful styling with attention to every detail.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    text: "Beauty care in a comfortable and welcoming space.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Care",
    text: "Clean spaces and care throughout your visit.",
  },
  {
    icon: Heart,
    title: "Personalised Services",
    text: "Services suited to your style and preferences.",
  },
];

export const WhyChooseSection = () => (
  <section className="bg-[#151515] px-5 py-8 text-white md:py-20">
    <div className="mx-auto max-w-7xl">

      <div className="mb-10 text-center">
        <span className="text-xs uppercase tracking-[3px] text-[#c9a96e]">
          The Deluxe Experience
        </span>

        <h2 className="mt-3 font-serif text-3xl sm:text-5xl">
          Why Choose Deluxe Salon?
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-xl border border-[#c9a96e]/25
            bg-white/5 p-6 text-center transition-colors
            hover:bg-white/10"
          >
            <Icon size={35} className="mx-auto text-[#c9a96e]" />

            <h3 className="mt-5 font-serif text-xl">
              {title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-white/65">
              {text}
            </p>
          </div>
        ))}
      </div>

    </div>
  </section>
);


// SECTION 05 — OUR EXPERTS

const experts = [
  {
    title: "Hair Stylist",
    image: hairStylistImage,
    text: "Hair cutting, styling and colouring.",
  },
  {
    title: "Beauty Specialist",
    image: beautySpecialistImage,
    text: "Skin care, facials and beauty treatments.",
  },
  {
    title: "Makeup Artist",
    image: makeupArtistImage,
    text: "Bridal and special occasion makeup.",
  },
];

export const ExpertsSection = () => (
  <section className="bg-[#faf7f2] px-5 py-8 md:py-12">
    <div className="mx-auto max-w-7xl">

      <SectionHeading
        label="Meet Our Team"
        title="The People Behind Your Perfect Look"
        text="Discover the professionals behind your salon experience."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {experts.map((expert) => (
          <div
            key={expert.title}
            className="group overflow-hidden rounded-xl 
            border border-[#e7ded0] bg-white"
          >
            <SalonImage
              src={expert.image}
              alt={expert.title}
              className="aspect-4/5"
            />

            <div className="p-5 text-center">
              <h3 className="font-serif text-2xl text-[#171717]">
                {expert.title}
              </h3>

              <p className="mt-2 text-sm text-[#666666]">
                {expert.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-9 text-center">
        <GoldButton to="/experts">
          Meet Our Experts
        </GoldButton>
      </div>

    </div>
  </section>
);


// SECTION 06 — SALON GALLERY

const gallery = [
  { image: env.VITE_HOME_G1, alt: "Salon interior" },
  { image: env.VITE_HOME_G2, alt: "Hair styling" },
  { image: env.VITE_HOME_G3, alt: "Beauty treatment" },
  { image: env.VITE_HOME_G4, alt: "Salon experience" },
];

export const GallerySection = () => (
  <section className="bg-white px-5 py-8 md:py-12">
    <div className="mx-auto max-w-7xl">

      <SectionHeading
        label="Our Gallery"
        title="A Glimpse Inside Deluxe"
        text="Explore our space, styling and beauty experiences."
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        {gallery.map((item) => (
          <div key={item.alt} className="group">
            <SalonImage
              src={item.image}
              alt={item.alt}
              className="aspect-square rounded-xl"
            />
          </div>
        ))}
      </div>

      <div className="mt-9 text-center">
        <GoldButton to="/gallery">
          View Full Gallery
        </GoldButton>
      </div>

    </div>
  </section>
);


// SECTION 07 — MEMBERSHIP

export const MembershipSection = () => (
  <section className="bg-[#faf7f2] px-5 py-8 md:py-12">
    <div className="mx-auto grid max-w-7xl items-center
    gap-8 rounded-2xl bg-[#171717] p-8 text-white
    md:grid-cols-2 md:p-12 lg:p-16">

      <div>
        <Crown size={42} className="text-[#c9a96e]" />

        <span className="mt-5 block text-xs uppercase 
        tracking-[3px] text-[#c9a96e]">
          Deluxe Membership
        </span>

        <h2 className="mt-4 font-serif text-4xl lg:text-5xl">
          Make Self-Care
          <span className="block italic text-[#c9a96e]">
            A Beautiful Habit.
          </span>
        </h2>

        <p className="mt-5 text-sm leading-relaxed text-white/70">
          Explore our membership options and make time for
          the beauty and wellness services you enjoy.
        </p>

        <div className="mt-7">
          <GoldButton to="/membership">
            Explore Membership
          </GoldButton>
        </div>
      </div>

      <div className="grid gap-4">
        {[
          { icon: Crown, text: "Explore Member Benefits" },
          { icon: Sparkles, text: "Personal Beauty Care" },
          { icon: CalendarDays, text: "Plan Your Salon Visits" },
          { icon: Users, text: "Connect With Our Team" },
        ].map(({ icon: Icon, text }) => (
          <div
            key={text}
            className="flex items-center gap-4 rounded-lg
            border border-[#c9a96e]/25 bg-white/5 p-4"
          >
            <Icon size={23} className="shrink-0 text-[#c9a96e]" />
            <p className="text-sm font-medium">{text}</p>
          </div>
        ))}
      </div>

    </div>
  </section>
);


// SECTION 08 — FAQ

const faqs = [
  {
    question: "How can I book an appointment?",
    answer: "Visit our booking page, choose your preferred service and follow the appointment booking steps.",
  },
  {
    question: "Can I choose my preferred stylist?",
    answer: "Please contact our team to check the availability of your preferred stylist.",
  },
  {
    question: "Do you offer bridal makeup?",
    answer: "Explore our Makeup & Bridal service page or contact our team for more information.",
  },
  {
    question: "How can I check service prices?",
    answer: "Visit the relevant service page or contact our salon team for current pricing.",
  },
  {
    question: "How can I learn about membership plans?",
    answer: "Visit our Membership page to explore available plans and benefits.",
  },
];

export const FAQSection = () => (
  <section className="bg-white px-5 py-8 md:py-12">
    <div className="mx-auto max-w-3xl">

      <SectionHeading
        label="Have Questions?"
        title="Frequently Asked Questions"
      />

      <div className="space-y-3">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-lg border
            border-[#e7ded0] bg-[#faf7f2] p-5"
          >
            <summary
              className="flex cursor-pointer list-none
              items-center justify-between gap-4
              text-sm font-semibold text-[#171717] sm:text-base
              [&::-webkit-details-marker]:hidden"
            >
              {faq.question}

              <Plus
                size={19}
                className="shrink-0 text-[#92703a]
                transition-transform group-open:rotate-45"
              />
            </summary>

            <p className="mt-4 text-sm leading-relaxed text-[#666666]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

    </div>
  </section>
);


// SECTION 09 — BOOK APPOINTMENT CTA

export const AppointmentSection = () => (
  <section className="bg-[#c9a96e] px-5 py-8 md:py-12">
    <div className="mx-auto max-w-3xl text-center text-[#171717]">

      <CalendarDays size={40} className="mx-auto" />

      <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
        Ready for a Beautiful Change?
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm 
      leading-relaxed sm:text-base">
        Make a little time for yourself. Book your next
        appointment and enjoy the Deluxe Salon experience.
      </p>

      <Link
        to="/booking"
        className="mt-7 inline-flex items-center justify-center
        gap-2 rounded-md bg-[#171717] px-7 py-4
        text-sm font-semibold text-white transition-colors
        hover:bg-[#333333]"
      >
        Book Your Appointment
        <ArrowRight size={19} />
      </Link>

    </div>
  </section>
);

const Home = ({ header }) => (
  <HomeHero header={header}>
    <ServicesSection />
    <AboutSection />
    <WhyChooseSection />
    <ExpertsSection />
    <GallerySection />
    <MembershipSection />
    <FAQSection />
    <AppointmentSection />
  </HomeHero>
);

export default Home;
