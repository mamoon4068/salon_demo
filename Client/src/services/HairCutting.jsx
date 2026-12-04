import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Scissors,
  ArrowUpRight,
  ArrowRight,
  Clock,
  Sparkles,
  ShieldCheck,
  Users,
  CheckCircle,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Haircut services data
const haircuts = [
  {
    id: 1,
    name: "Textured Crop",
    category: "Men",
    price: 499,
    time: "30 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_1,
    description: "A modern, low-maintenance haircut with natural texture.",
  },
  {
    id: 2,
    name: "Fade Haircut",
    category: "Men",
    price: 399,
    time: "30 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_2,
    description: "Clean sides with a smooth transition for a sharp look.",
  },
  {
    id: 3,
    name: "Classic Pompadour",
    category: "Men",
    price: 599,
    time: "45 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_3,
    description: "A timeless hairstyle with volume and a refined finish.",
  },
  {
    id: 4,
    name: "French Crop",
    category: "Men",
    price: 499,
    time: "30 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_4,
    description: "A stylish short haircut for a fresh everyday appearance.",
  },
  {
    id: 5,
    name: "Layered Haircut",
    category: "Women",
    price: 799,
    time: "45 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_5,
    description: "Soft layers that add volume, movement and dimension.",
  },
  {
    id: 6,
    name: "Classic Bob",
    category: "Women",
    price: 899,
    time: "45 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_6,
    description: "A sophisticated haircut with a clean and elegant finish.",
  },
  {
    id: 7,
    name: "Butterfly Haircut",
    category: "Women",
    price: 999,
    time: "60 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_7,
    description: "Flowing layers for a naturally bouncy and voluminous look.",
  },
  {
    id: 8,
    name: "Curtain Bangs",
    category: "Women",
    price: 699,
    time: "40 min",
    image: import.meta.env.VITE_HAIRCUT_IMAGE_8,
    description: "Soft face-framing bangs for a fresh and effortless style.",
  },
];

// Hair styling services
const styling = [
  {
    name: "Professional Blow Dry",
    price: 499,
    description: "Smooth, shiny and beautifully finished hair.",
  },
  {
    name: "Hair Straightening",
    price: 799,
    description: "A sleek and polished temporary straight hairstyle.",
  },
  {
    name: "Hair Curling & Waves",
    price: 799,
    description: "Soft waves or defined curls for your perfect look.",
  },
  {
    name: "Party Hair Styling",
    price: 1299,
    description: "Elegant hairstyles for parties and special occasions.",
  },
];

// Salon features
const features = [
  {
    icon: Users,
    title: "Expert Hair Stylists",
    description: "Personalized styling by skilled professionals.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "Quality haircare products for beautiful results.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    description: "Clean tools and a comfortable salon environment.",
  },
  {
    icon: Scissors,
    title: "Personalized Styling",
    description: "Haircuts designed around your personality.",
  },
];

export default function HaircutStyling() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_HAIRCUT_HERO;
  const stylingImage = import.meta.env.VITE_HAIR_STYLING_IMAGE;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter haircut services
  const filteredHaircuts =
    category === "All"
      ? haircuts
      : haircuts.filter((item) => item.category === category);

  // Page scroll animations
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-content > *", {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        });

        gsap.from(".hero-image", {
          opacity: 0,
          x: 40,
          duration: 1,
          ease: "power3.out",
        });

        gsap.utils.toArray(".reveal").forEach((item) => {
          gsap.from(item, {
            opacity: 0,
            y: 35,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Animation when changing haircut category
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hair-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power2.out",
        }
      );
    }, cardsRef);

    return () => ctx.revert();
  }, [category]);

  // Open booking form
  function openBooking(service) {
    setSelectedService(service);
    setError("");
    dialogRef.current.showModal();
  }

  // Send booking enquiry on WhatsApp
  function handleBooking(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const date = form.get("date");

    if (!whatsappNumber) {
      setError("WhatsApp number is not configured.");
      return;
    }

    const message = `Hello Delux Salon,

I would like to book an appointment.

Name: ${name}
Phone: ${phone}
Service: ${selectedService?.name || "Hair Consultation"}
Preferred Date: ${date}

Please confirm availability.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  // Common input styling
  const inputClass =
    "w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-[#94703D]";

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8F5EF] text-[#171513]"
    >

      {/* ================= HERO SECTION ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-2 lg:px-12 lg:py-20">

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">
            <Scissors size={16} />
            DELUX SALON — HAIR STUDIO
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl lg:text-7xl">
            Great Hair.
            <span className="block text-[#94703D]">
              Greater Confidence.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            Your hair is a reflection of your personality. From classic
            haircuts to modern styling, our expert stylists help you
            discover a look that feels uniquely yours.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#haircut-services"
              className="inline-flex items-center gap-3 rounded-lg bg-[#171513] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#94703D]"
            >
              Explore Styles
              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              onClick={() => openBooking(null)}
              className="rounded-lg border border-[#94703D] px-6 py-4 text-sm font-medium text-[#94703D] transition-colors hover:bg-[#171513] hover:text-white"
            >
              Book Appointment
            </button>

          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-stone-600 sm:text-sm">

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              For Men & Women
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              Professional Stylists
            </span>

          </div>

        </div>

        {/* Hero image */}
        <div className="hero-image relative">

          <div className="group relative aspect-5/4 overflow-hidden rounded-2xl bg-[#E9DFCE] lg:aspect-4/5">

            {heroImage ? (
              <img
                src={heroImage}
                alt="Professional haircut and styling at Delux Salon"
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Scissors size={80} className="text-[#94703D]" />
              </div>
            )}

          </div>

          <div className="absolute bottom-5 left-4 right-4 rounded-xl bg-[#171513]/90 p-4 text-white sm:left-5 sm:right-auto sm:p-5">

            <p className="flex items-center gap-2 text-sm text-[#D8B77A]">
              <Sparkles size={17} />
              Your Style. Your Identity.
            </p>

            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              Look Good. Feel Good.
            </h3>

          </div>

        </div>

      </section>

      {/* ================= HAIRCUT SERVICES ================= */}

      <section
        id="haircut-services"
        className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 md:py-24"
      >

        <div className="mx-auto max-w-7xl">

          <div className="reveal text-center">

            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              DISCOVER YOUR NEXT LOOK
            </span>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl">
              Haircuts & Signature Styles
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
              Explore a range of haircuts designed for different hair types,
              lifestyles and personalities.
            </p>

          </div>

          {/* Category filter */}

          <div className="my-10 flex flex-wrap justify-center gap-3">

            {["All", "Men", "Women"].map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-300 ${
                  category === item
                    ? "border-[#171513] bg-[#171513] text-white"
                    : "border-stone-300 text-stone-600 hover:border-[#94703D] hover:text-[#94703D]"
                }`}
              >
                {item === "All" ? "All Styles" : item}
              </button>
            ))}

          </div>

          {/* Haircut cards */}

          <div
            ref={cardsRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >

            {filteredHaircuts.map((item) => (

              <article
                key={item.id}
                className="hair-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-4/5 overflow-hidden bg-[#E9DFCE]">

                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Scissors size={45} className="text-[#94703D]" />
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-4 py-2 text-xs font-medium">
                    {item.category}
                  </span>

                </div>

                <div className="flex flex-1 flex-col p-5">

                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <Clock size={15} />
                    {item.time}
                  </div>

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
                        ₹{item.price}
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={`Book ${item.name}`}
                      onClick={() => openBooking(item)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171513] text-white transition-colors hover:bg-[#94703D]"
                    >
                      <ArrowUpRight size={21} />
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-7 text-center text-xs leading-6 text-stone-500">
            Prices may vary depending on hair length, texture and styling requirements.
          </p>

        </div>

      </section>

      {/* ================= HAIR STYLING SECTION ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-16">

        <div className="reveal group aspect-4/5 overflow-hidden rounded-2xl bg-[#E9DFCE]">

          {stylingImage ? (
            <img
              src={stylingImage}
              alt="Professional hair styling treatment"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Sparkles size={70} className="text-[#94703D]" />
            </div>
          )}

        </div>

        <div className="reveal">

          <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
            STYLE WITHOUT LIMITS
          </span>

          <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
            Beautiful Hair.
            <span className="block text-[#94703D]">
              Every Occasion.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
            Whether it's an everyday look, a special celebration or a
            complete transformation, our styling services bring out the
            best in your hair.
          </p>

          <div className="mt-7">

            {styling.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 border-b border-stone-300 py-5"
              >

                <div>
                  <h3 className="font-medium sm:text-lg">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-stone-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">

                  <span className="text-sm font-semibold text-[#94703D] sm:text-base">
                    ₹{item.price}
                  </span>

                  <button
                    type="button"
                    aria-label={`Book ${item.name}`}
                    onClick={() => openBooking(item)}
                    className="rounded-full border border-[#94703D] p-2 text-[#94703D] transition-colors hover:bg-[#171513] hover:text-white"
                  >
                    <ArrowUpRight size={18} />
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-white px-5 py-16 sm:px-8 md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="reveal mb-12 text-center">

            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              THE DELUX EXPERIENCE
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              More Than Just a Haircut
            </h2>

            <p className="mt-4 text-sm text-stone-600 sm:text-base">
              A salon experience designed around you.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="reveal group rounded-2xl border border-stone-200 bg-[#F8F5EF] p-6 transition-shadow hover:shadow-lg"
                >

                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D8B77A]/20 text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-[#D8B77A]">

                    <Icon size={27} />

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

      {/* ================= BOOKING CTA ================= */}

      <section className="bg-[#f8f5ef] px-5 py-16 text-center md:py-24">

        <div className="reveal">

          <Scissors
            size={42}
            className="mx-auto text-[#D8B77A]"
          />

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-black md:text-5xl">

            Your Next Great Look

            <span className="block text-[#D8B77A]">
              Starts Here.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-black sm:text-base">
            Ready for a fresh haircut or a completely new style?
            Book an appointment and let our stylists take care of the rest.
          </p>

          <button
            type="button"
            onClick={() => openBooking(null)}
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D8B77A] px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            Book Your Appointment
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* ================= BOOKING POPUP ================= */}

      <dialog
        ref={dialogRef}
        aria-labelledby="booking-title"
        className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-md overflow-y-auto rounded-2xl bg-white p-6 text-[#171513] shadow-2xl backdrop:bg-black/70 sm:p-8"
      >

        <button
          type="button"
          aria-label="Close booking form"
          onClick={() => dialogRef.current.close()}
          className="absolute right-4 top-4 rounded-full bg-stone-100 p-2 hover:bg-stone-200"
        >
          <X size={20} />
        </button>

        <Scissors size={30} className="text-[#94703D]" />

        <h2
          id="booking-title"
          className="mt-4 font-serif text-3xl"
        >
          Book Appointment
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Fill in your details and contact our salon team.
        </p>

        <div className="my-5 rounded-lg bg-[#F8F5EF] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-medium text-[#94703D]">
            {selectedService?.name || "Hair Consultation"}
          </h3>

          {selectedService && (
            <p className="mt-1 font-semibold">
              From ₹{selectedService.price}
            </p>
          )}

        </div>

        <form onSubmit={handleBooking} className="space-y-4">

          <div>
            <label htmlFor="booking-name" className="mb-2 block text-sm">
              Full Name
            </label>

            <input
              id="booking-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="booking-phone" className="mb-2 block text-sm">
              Mobile Number
            </label>

            <input
              id="booking-phone"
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
            <label htmlFor="booking-date" className="mb-2 block text-sm">
              Preferred Date
            </label>

            <input
              id="booking-date"
              type="date"
              name="date"
              min={new Date().toLocaleDateString("en-CA")}
              required
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#171513] py-4 text-sm font-medium text-white transition-colors hover:bg-[#94703D]"
          >
            Continue on WhatsApp
          </button>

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