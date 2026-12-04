import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Hand,
  Footprints,
  Sparkles,
  Heart,
  ShieldCheck,
  Flower2,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Check,
  ChevronDown,
  CalendarDays,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Nail care services
const services = [
  {
    id: 1,
    name: "Classic Manicure",
    category: "Manicure",
    price: 499,
    time: "30 min",
    image: import.meta.env.VITE_NAIL_IMAGE_1,
    description: "Nail shaping, gentle cuticle care and a beautiful finish.",
  },
  {
    id: 2,
    name: "Spa Manicure",
    category: "Manicure",
    price: 899,
    time: "45 min",
    image: import.meta.env.VITE_NAIL_IMAGE_2,
    description: "Relaxing hand care with exfoliation and moisturizing.",
  },
  {
    id: 3,
    name: "Gel Manicure",
    category: "Manicure",
    price: 1199,
    time: "60 min",
    image: import.meta.env.VITE_NAIL_IMAGE_3,
    description: "Glossy gel polish for a smooth and durable finish.",
  },
  {
    id: 4,
    name: "Classic Pedicure",
    category: "Pedicure",
    price: 699,
    time: "40 min",
    image: import.meta.env.VITE_NAIL_IMAGE_4,
    description: "Essential foot care, nail shaping and gentle cleansing.",
  },
  {
    id: 5,
    name: "Spa Pedicure",
    category: "Pedicure",
    price: 1299,
    time: "60 min",
    image: import.meta.env.VITE_NAIL_IMAGE_5,
    description: "A relaxing foot care experience with scrub and massage.",
  },
  {
    id: 6,
    name: "Luxury Pedicure",
    category: "Pedicure",
    price: 1799,
    time: "75 min",
    image: import.meta.env.VITE_NAIL_IMAGE_6,
    description: "Premium foot care with moisturizing and finishing touches.",
  },
  {
    id: 7,
    name: "Signature Nail Art",
    category: "Nail Art",
    price: 799,
    time: "45 min",
    image: import.meta.env.VITE_NAIL_IMAGE_7,
    description: "Creative nail designs personalized to your style.",
  },
  {
    id: 8,
    name: "Nail Extensions",
    category: "Nail Art",
    price: 1499,
    time: "90 min",
    image: import.meta.env.VITE_NAIL_IMAGE_8,
    description: "Beautiful nail extensions with your preferred shape.",
  },
];

// Nail polish shades
const shades = [
  { name: "Soft Nude", color: "#DCB5A5" },
  { name: "Rose Pink", color: "#D48F9C" },
  { name: "Cherry Red", color: "#A72C3B" },
  { name: "French White", color: "#F4E7DE" },
  { name: "Burgundy", color: "#652936" },
  { name: "Mocha Brown", color: "#916B56" },
  { name: "Lavender", color: "#B8A3CF" },
  { name: "Classic Black", color: "#242124" },
];

// Nail care packages
const packages = [
  {
    name: "Essential Care",
    price: 999,
    time: "70 min",
    features: [
      "Classic Manicure",
      "Classic Pedicure",
      "Nail Shaping",
      "Regular Nail Polish",
    ],
  },
  {
    name: "Signature Care",
    price: 1999,
    time: "105 min",
    popular: true,
    features: [
      "Spa Manicure",
      "Spa Pedicure",
      "Hand & Foot Scrub",
      "Relaxing Massage",
      "Regular Nail Polish",
    ],
  },
  {
    name: "Luxury Nail Ritual",
    price: 2999,
    time: "135 min",
    features: [
      "Gel Manicure",
      "Luxury Pedicure",
      "Hand & Foot Massage",
      "Moisturizing Care",
      "Gel Polish Finish for Hands",
    ],
  },
];

// Nail care process
const steps = [
  {
    title: "Consultation & Cleansing",
    description: "Understand your preferences and gently cleanse your nails.",
  },
  {
    title: "Shaping & Cuticle Care",
    description: "Shape your nails and provide gentle cuticle care.",
  },
  {
    title: "Relaxing Hand & Foot Care",
    description: "Enjoy suitable exfoliation, massage and moisturizing.",
  },
  {
    title: "Polish & Finishing",
    description: "Complete your look with your favorite nail polish shade.",
  },
];

// Why choose us
const features = [
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    description: "Properly cleaned tools and a comfortable salon environment.",
  },
  {
    icon: Sparkles,
    title: "Premium Nail Products",
    description: "Quality nail care products for beautiful finishes.",
  },
  {
    icon: Heart,
    title: "Personalized Care",
    description: "Nail care designed around your preferences and comfort.",
  },
  {
    icon: Flower2,
    title: "Relaxing Experience",
    description: "Enjoy a little time for yourself and your beauty.",
  },
];

// Frequently asked questions
const faqs = [
  {
    question: "What is the difference between manicure and pedicure?",
    answer:
      "A manicure focuses on your hands and fingernails, while a pedicure focuses on your feet and toenails.",
  },
  {
    question: "Do you provide manicure and pedicure for men?",
    answer:
      "Yes, our hand and foot care services are available for both men and women.",
  },
  {
    question: "How long does gel nail polish last?",
    answer:
      "Gel polish may last around two to three weeks, depending on nail growth, application and aftercare.",
  },
  {
    question: "Can I choose my own nail art design?",
    answer:
      "Yes, you can share your preferred design with our nail technician.",
  },
  {
    question: "Can I book manicure and pedicure together?",
    answer:
      "Yes, you can choose one of our combo packages for complete hand and foot care.",
  },
  {
    question: "What if I have a nail infection or injury?",
    answer:
      "Please inform our team before booking. An active infection or open wound should be assessed by a healthcare professional before salon treatment.",
  },
];

// Common Tailwind classes
const container =
  "mx-auto max-w-7xl px-4 sm:px-8 lg:px-12";

const heading =
  "font-serif text-3xl sm:text-4xl lg:text-5xl";

const subtitle =
  "text-xs font-semibold tracking-[3px] text-[#94703D]";

const primaryBtn =
  "inline-flex items-center justify-center gap-3 rounded-lg bg-[#171513] px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#94703D]";

const inputClass =
  "w-full min-w-0 rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-[#94703D] focus:ring-1 focus:ring-[#94703D]";

// Reusable image component
function NailImage({ src, alt, hero = false }) {
  const [failed, setFailed] = useState(false);

  return src && !failed ? (
    <img
      src={src}
      alt={alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
    />
  ) : (
    <div className="flex h-full items-center justify-center bg-[#F3E5E1]">
      <Hand size={60} className="text-[#94703D]" />
    </div>
  );
}

// Reusable section heading
function SectionHeading({ label, title, description }) {
  return (
    <div className="reveal mb-10 text-center">
      <span className={subtitle}>{label}</span>

      <h2 className={`${heading} mt-4`}>
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function ManicurePedicure() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedShade, setSelectedShade] = useState(shades[0]);
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_NAIL_HERO;
  const processImage = import.meta.env.VITE_NAIL_PROCESS;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter nail services
  const filteredServices =
    category === "All"
      ? services
      : services.filter((item) => item.category === category);

  // GSAP page animation
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        // Hero text animation
        gsap.from(".hero-content > *", {
          opacity: 0,
          y: 35,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        });

        // Hero image animation
        gsap.from(".hero-image", {
          opacity: 0,
          x: 40,
          duration: 1,
          ease: "power3.out",
        });

        // Scroll reveal animation
        gsap.utils
          .toArray(".reveal", pageRef.current)
          .forEach((item) => {
            gsap.from(item, {
              opacity: 0,
              y: 30,
              duration: 0.45,
              ease: "power2.out",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                once: true,
              },
            });
          });
      },
      pageRef
    );

    return () => mm.revert();
  }, []);

  // Category filter animation
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".nail-card",
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
          }
        );
      },
      cardsRef
    );

    ScrollTrigger.refresh();

    return () => mm.revert();
  }, [category]);

  // Open booking popup
  function openBooking(service = null) {
    setSelectedService(service);
    setError("");
    dialogRef.current.showModal();
  }

  // Send appointment enquiry on WhatsApp
  function handleBooking(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name").trim();
    const phone = form.get("phone");
    const date = form.get("date");
    const shade = form.get("shade");

    if (!name) {
      setError("Please enter your full name.");
      return;
    }

    if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
      setError("Please configure a valid WhatsApp number.");
      return;
    }

    setError("");

    const message = `Hello Delux Salon,

I would like to book a nail care appointment.

Name: ${name}
Mobile: ${phone}
Service: ${selectedService?.name || "Nail Care Consultation"}
Preferred Nail Color: ${shade}
Preferred Date: ${date}

Please confirm your availability.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  // Disable past dates
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8F5EF] text-[#171513]"
    >

      {/* ================ HERO SECTION ================ */}

      <section
        className={`${container} grid items-center gap-10 py-8 lg:grid-cols-2 lg:py-12`}
      >

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">
            <Hand size={17} className="shrink-0" />
            DELUX SALON — NAIL & BEAUTY STUDIO
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">

            Beautiful Hands.

            <span className="block text-[#94703D]">
              Happy Feet.
            </span>

          </h1>

          <p className="mt-5 text-lg font-medium text-[#94703D] sm:text-xl">
            Elegance Begins At Your Fingertips.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            Give your hands and feet the care they deserve.
            From classic manicures to relaxing pedicures and
            beautiful nail art, discover a little luxury in every detail.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <a href="#nail-services" className={primaryBtn}>
              Explore Nail Services
              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-lg border border-[#94703D] px-6 py-4 text-sm font-medium text-[#94703D] transition-colors hover:bg-[#171513] hover:text-white"
            >
              Book Appointment
            </button>

          </div>

          {/* Nail colors */}

          <div className="mt-8 flex flex-wrap items-center gap-2">

            {shades.slice(0, 5).map((item) => (
              <span
                key={item.name}
                title={item.name}
                className="h-8 w-8 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: item.color }}
              />
            ))}

            <span className="ml-2 text-xs text-stone-600">
              Find your favorite shade
            </span>

          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-stone-600 sm:text-sm">

            {[
              "For Men & Women",
              "Professional Nail Care",
              "Hygienic Environment",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2">
                <Check size={17} className="text-[#94703D]" />
                {item}
              </span>
            ))}

          </div>

        </div>

        {/* Hero image */}

        <div className="hero-image relative">

          <div className="group aspect-4/5 max-h-155 overflow-hidden rounded-2xl">

            <NailImage
              src={heroImage}
              alt="Premium manicure and pedicure at Delux Salon"
              hero
            />

          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#171513]/90 p-5 text-white sm:right-auto">

            <p className="flex items-center gap-2 text-xs text-[#D8B77A]">
              <Sparkles size={17} />
              THE ART OF NAIL BEAUTY
            </p>

            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              Beauty In Every Detail.
            </h3>

          </div>

        </div>

      </section>

      {/* ================ SERVICE HIGHLIGHTS ================ */}

      <section className="bg-[#F3E5E1] py-5">

        <div className={`${container} grid grid-cols-2 gap-6 lg:grid-cols-4`}>

          {[
            { icon: Hand, title: "Beautiful Hands" },
            { icon: Footprints, title: "Relaxing Foot Care" },
            { icon: Sparkles, title: "Creative Nail Art" },
            { icon: ShieldCheck, title: "Hygiene & Care" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="reveal flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
              >

                <Icon
                  size={28}
                  className="shrink-0 text-[#94703D]"
                />

                <h3 className="text-sm font-medium sm:text-base">
                  {item.title}
                </h3>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================ NAIL SERVICES ================ */}

      <section
        id="nail-services"
        className="scroll-mt-24 bg-white py-8 md:py-12"
      >

        <div className={container}>

          <SectionHeading
            label="A LITTLE LUXURY FOR YOUR HANDS & FEET"
            title="Discover Our Nail Care Services"
            description="Explore professional manicures, relaxing pedicures and creative nail designs for every occasion."
          />

          {/* Category filter */}

          <div className="mb-9 flex flex-wrap justify-center gap-3">

            {["All", "Manicure", "Pedicure", "Nail Art"].map(
              (item) => (

                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-5 py-3 text-sm font-medium transition-colors duration-300 ${
                    category === item
                      ? "border-[#171513] bg-[#171513] text-white"
                      : "border-stone-300 text-stone-600 hover:border-[#94703D] hover:text-[#94703D]"
                  }`}
                >
                  {item === "All" ? "All Services" : item}
                </button>

              )
            )}

          </div>

          {/* Service cards */}

          <div
            ref={cardsRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >

            {filteredServices.map((item) => (

              <article
                key={item.id}
                className="nail-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-4/3 overflow-hidden">

                  <NailImage
                    src={item.image}
                    alt={item.name}
                  />

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-4 py-2 text-xs font-medium">
                    {item.category}
                  </span>

                </div>

                <div className="flex flex-1 flex-col p-5">

                  <p className="flex items-center gap-2 text-xs text-stone-500">
                    <Clock size={15} />
                    {item.time}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl">
                    {item.name}
                  </h3>

                  <p className="mb-5 mt-2 flex-1 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between gap-3 border-t border-stone-200 pt-4">

                    <div>
                      <p className="text-xs text-stone-500">
                        Starting from
                      </p>

                      <span className="text-xl font-semibold text-[#94703D]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={`Book ${item.name}`}
                      onClick={() => openBooking(item)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171513] text-white transition-colors hover:bg-[#94703D]"
                    >
                      <ArrowUpRight size={22} />
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-7 text-center text-xs leading-6 text-stone-500">
            Final prices may vary depending on nail length,
            design and selected products.
          </p>

        </div>

      </section>

      {/* ================ NAIL COLOR SELECTOR ================ */}

      <section className={`${container} py-8 md:py-12`}>

        <SectionHeading
          label="YOUR NAILS. YOUR STYLE."
          title="Find Your Signature Nail Color"
          description="From timeless nude shades to bold statement colors, choose a shade that feels like you."
        />

        <div className="reveal grid items-center gap-8 rounded-2xl border border-[#D8B77A]/50 bg-white p-5 sm:p-8 lg:grid-cols-2 lg:p-10">

          {/* Selected nail color preview */}

          <div className="flex min-h-70 flex-col items-center justify-center rounded-2xl bg-[#F3E5E1] p-6 sm:min-h-87.5">

            <div className="flex items-end justify-center gap-3 sm:gap-5">

              {[90, 120, 135, 110, 80].map((height, index) => (

                <div
                  key={index}
                  className="w-8 rounded-t-full rounded-b-xl border border-white/40 shadow-lg transition-colors duration-500 sm:w-12"
                  style={{
                    height: `${height}px`,
                    backgroundColor: selectedShade.color,
                    backgroundImage:
                      "linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.45) 45%, transparent 65%)",
                  }}
                />

              ))}

            </div>

            <p className="mt-8 text-xs font-medium tracking-widest text-[#94703D]">
              YOUR SELECTED SHADE
            </p>

            <h3
              aria-live="polite"
              className="mt-2 text-center font-serif text-3xl"
            >
              {selectedShade.name}
            </h3>

          </div>

          {/* Color options */}

          <div>

            <h3 className="font-serif text-3xl">
              Choose Your Favorite Shade
            </h3>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              Click on a color to preview your preferred nail polish.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">

              {shades.map((item) => {

                const active = selectedShade.name === item.name;

                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedShade(item)}
                    className="group flex flex-col items-center gap-2"
                  >

                    <span
                      className={`flex h-16 w-12 items-center justify-center rounded-t-full rounded-b-xl border-4 shadow-sm transition-all duration-300 motion-safe:group-hover:scale-110 ${
                        active
                          ? "border-[#D8B77A]"
                          : "border-stone-100"
                      }`}
                      style={{ backgroundColor: item.color }}
                    >

                      {active && (
                        <Check
                          size={23}
                          className="text-white drop-shadow-md"
                        />
                      )}

                    </span>

                    <span className="text-center text-xs text-stone-600">
                      {item.name}
                    </span>

                  </button>
                );
              })}

            </div>

            <button
              type="button"
              onClick={() => openBooking()}
              className={`${primaryBtn} mt-8 w-full`}
            >
              Book With This Color
              <ArrowRight size={18} />
            </button>

            <p className="mt-3 text-xs leading-5 text-stone-500">
              Colors are illustrative. Actual polish shades may vary.
            </p>

          </div>

        </div>

      </section>

      {/* ================ NAIL CARE PACKAGES ================ */}

      <section className="bg-white py-8 md:py-12">

        <div className={container}>

          <SectionHeading
            label="COMPLETE CARE FROM TIPS TO TOES"
            title="Exclusive Nail Care Packages"
            description="Enjoy complete hand and foot care with our signature combination packages."
          />

          <div className="grid items-stretch gap-8 pt-4 md:grid-cols-2 lg:grid-cols-3">

            {packages.map((item) => (

              <article
                key={item.name}
                className={`reveal relative flex flex-col rounded-2xl border p-6 transition-shadow duration-300 hover:shadow-xl sm:p-8 ${
                  item.popular
                    ? "border-[#D8B77A] bg-[#171513] text-white shadow-lg"
                    : "border-[#D8B77A]/50 bg-[#F8F5EF]"
                }`}
              >

                {item.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#D8B77A] px-5 py-2 text-xs font-bold tracking-wider text-black">
                    SIGNATURE PACKAGE
                  </span>
                )}

                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B77A]/20 text-[#B89151]">
                  <Sparkles size={30} />
                </div>

                <h3 className="font-serif text-3xl">
                  {item.name}
                </h3>

                <p className="mt-4 flex items-center gap-2 text-sm opacity-80">
                  <Clock size={16} />
                  {item.time}
                </p>

                <div className="mt-5">

                  <p className="text-xs opacity-70">
                    Starting from
                  </p>

                  <span className="font-serif text-4xl">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>

                </div>

                <div className="my-6 h-px bg-[#D8B77A]/40" />

                <ul className="mb-8 flex-1 space-y-4">

                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6"
                    >

                      <Check
                        size={18}
                        className="mt-1 shrink-0 text-[#B89151]"
                      />

                      {feature}

                    </li>
                  ))}

                </ul>

                <button
                  type="button"
                  onClick={() => openBooking(item)}
                  className={`flex w-full items-center justify-center gap-3 rounded-lg px-4 py-4 text-sm font-semibold transition-colors ${
                    item.popular
                      ? "bg-[#D8B77A] text-black hover:bg-white"
                      : "bg-[#171513] text-white hover:bg-[#94703D]"
                  }`}
                >
                  Book This Package
                  <ArrowRight size={18} />
                </button>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ================ NAIL CARE PROCESS ================ */}

      <section
        className={`${container} grid items-center gap-10 py-8 md:py-12 lg:grid-cols-2 lg:gap-16`}
      >

        <div className="reveal group aspect-4/5 max-h-155 overflow-hidden rounded-2xl">

          <NailImage
            src={processImage}
            alt="Professional nail technician providing manicure care"
          />

        </div>

        <div className="reveal">

          <span className={subtitle}>
            YOUR PERSONAL NAIL CARE JOURNEY
          </span>

          <h2 className={`${heading} mt-4 leading-tight`}>

            A Beautiful Finish.

            <span className="block text-[#94703D]">
              A Relaxing Experience.
            </span>

          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
            We focus on every little detail, from gentle cleansing
            to your favorite polish, making your nail care
            experience comfortable and personalized.
          </p>

          <div className="mt-8 space-y-6">

            {steps.map((item, index) => (

              <div
                key={item.title}
                className="group flex items-start gap-4 sm:gap-5"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8B77A] bg-white font-serif text-xl text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-white sm:h-14 sm:w-14">
                  0{index + 1}
                </div>

                <div>

                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>

                </div>

              </div>

            ))}

          </div>

          <button
            type="button"
            onClick={() => openBooking()}
            className={`${primaryBtn} mt-8`}
          >
            Start Your Nail Care Journey
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* ================ WHY CHOOSE US ================ */}

      <section className="bg-white py-8 md:py-12">

        <div className={container}>

          <SectionHeading
            label="THE DELUX EXPERIENCE"
            title="More Than Just Nail Care"
            description="Thoughtful care, beautiful finishes and a relaxing salon experience."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="reveal group rounded-2xl border border-stone-200 bg-[#F8F5EF] p-6 transition-shadow duration-300 hover:shadow-lg"
                >

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F3E5E1] text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-[#D8B77A]">

                    <Icon size={28} />

                  </div>

                  <h3 className="text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================ NAIL CARE QUOTE ================ */}

      <section className="bg-[#F3E5E1] px-5 py-8 text-center md:py-12">

        <div className="reveal mx-auto max-w-3xl">

          <Heart
            size={40}
            className="mx-auto text-[#94703D]"
          />

          <h2 className="mt-5 font-serif text-3xl leading-relaxed sm:text-4xl lg:text-5xl">

            Beautiful Nails Are A Little Detail
            That Makes A Big Difference.

          </h2>

          <p className="mt-5 text-xs font-medium tracking-[3px] text-[#94703D]">
            DELUX SALON — NAIL STUDIO
          </p>

        </div>

      </section>

      {/* ================ FAQ SECTION ================ */}

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-8 md:py-12">

        <SectionHeading
          label="EVERYTHING YOU NEED TO KNOW"
          title="Frequently Asked Questions"
        />

        <div className="reveal space-y-3">

          {faqs.map((item) => (

            <details
              key={item.question}
              name="nail-faq"
              className="group rounded-xl border border-stone-200 bg-white"
            >

              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-medium sm:text-base">

                {item.question}

                <ChevronDown
                  size={20}
                  className="shrink-0 text-[#94703D] transition-transform duration-300 group-open:rotate-180"
                />

              </summary>

              <p className="px-5 pb-5 text-sm leading-7 text-stone-600">
                {item.answer}
              </p>

            </details>

          ))}

        </div>

      </section>

      {/* ================ BOOKING CTA ================ */}

      <section className="bg-[#e8dfd0] px-5 py-10 text-center md:py-14">

        <div className="reveal">

          <Sparkles
            size={45}
            className="mx-auto text-[#D8B77A]"
          />

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">

            Perfect Nails.

            <span className="block text-[#D8B77A]">
              Beautiful Moments.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white sm:text-base">
            Pamper yourself from tips to toes with our professional
            manicure, pedicure and nail art services.
          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#D8B77A] px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            <CalendarDays size={19} />
            Book Your Appointment
          </button>

        </div>

      </section>

      {/* ================ BOOKING POPUP ================ */}

      <dialog
        ref={dialogRef}
        aria-labelledby="nail-booking-title"
        className="fixed inset-0 m-auto max-h-[90dvh] w-[92%] max-w-md overflow-y-auto rounded-2xl bg-white p-5 text-[#171513] shadow-2xl backdrop:bg-black/70 sm:p-8"
      >

        <button
          type="button"
          aria-label="Close booking form"
          onClick={() => dialogRef.current.close()}
          className="absolute right-4 top-4 rounded-full bg-stone-100 p-2 hover:bg-stone-200"
        >
          <X size={20} />
        </button>

        <Hand size={32} className="text-[#94703D]" />

        <h2
          id="nail-booking-title"
          className="mt-4 font-serif text-3xl"
        >
          Book Your Nail Care
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Share your details to enquire about an appointment.
        </p>

        <div className="my-5 rounded-lg bg-[#F3E5E1] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-semibold text-[#94703D]">
            {selectedService?.name || "Nail Care Consultation"}
          </h3>

          {selectedService && (
            <p className="mt-1 text-sm">
              From ₹{selectedService.price.toLocaleString("en-IN")}
            </p>
          )}

        </div>

        <form onSubmit={handleBooking} className="space-y-4">

          <div>

            <label
              htmlFor="nail-name"
              className="mb-2 block text-sm"
            >
              Full Name
            </label>

            <input
              id="nail-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputClass}
            />

          </div>

          <div>

            <label
              htmlFor="nail-phone"
              className="mb-2 block text-sm"
            >
              Mobile Number
            </label>

            <input
              id="nail-phone"
              type="tel"
              name="phone"
              placeholder="Enter mobile number"
              autoComplete="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              required
              className={inputClass}
            />

          </div>

          <div>

            <label
              htmlFor="nail-shade"
              className="mb-2 block text-sm"
            >
              Preferred Nail Color
            </label>

            <select
              id="nail-shade"
              name="shade"
              value={selectedShade.name}
              onChange={(e) =>
                setSelectedShade(
                  shades.find((item) => item.name === e.target.value)
                )
              }
              className={inputClass}
            >

              {shades.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}

            </select>

          </div>

          <div>

            <label
              htmlFor="nail-date"
              className="mb-2 block text-sm"
            >
              Preferred Date
            </label>

            <input
              id="nail-date"
              type="date"
              name="date"
              min={today}
              required
              className={inputClass}
            />

          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#171513] py-4 text-sm font-semibold text-white transition-colors hover:bg-[#94703D]"
          >
            Continue on WhatsApp
          </button>

          <p className="text-xs leading-5 text-stone-500">
            Appointment availability will be confirmed by our salon team.
          </p>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

        </form>

      </dialog>

    </main>
  );
}