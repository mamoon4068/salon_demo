import { useState, useEffect, useRef } from "react";
import {
  Palette,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Clock,
  CheckCircle,
  ShieldCheck,
  Users,
  ChevronDown,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Hair coloring services
const services = [
  {
    id: 1,
    name: "Global Hair Color",
    category: "Classic",
    price: 1499,
    time: "60 - 90 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_1,
    description: "A beautiful, even color from roots to ends.",
  },
  {
    id: 2,
    name: "Hair Highlights",
    category: "Highlights",
    price: 1999,
    time: "90 - 120 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_2,
    description: "Add brightness and dimension to your natural hair.",
  },
  {
    id: 3,
    name: "Balayage",
    category: "Highlights",
    price: 3499,
    time: "120 - 180 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_3,
    description: "Soft, hand-painted highlights with a natural finish.",
  },
  {
    id: 4,
    name: "Ombre Hair Color",
    category: "Highlights",
    price: 2999,
    time: "120 - 180 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_4,
    description: "A smooth transition from darker roots to lighter ends.",
  },
  {
    id: 5,
    name: "Root Touch-Up",
    category: "Classic",
    price: 799,
    time: "45 - 60 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_5,
    description: "Refresh your roots and maintain your favorite shade.",
  },
  {
    id: 6,
    name: "Fashion Hair Color",
    category: "Fashion",
    price: 2499,
    time: "90 - 180 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_6,
    description: "Express your personality with bold and creative shades.",
  },
  {
    id: 7,
    name: "Men's Hair Color",
    category: "Men",
    price: 999,
    time: "45 - 60 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_7,
    description: "Natural and modern hair colors for a confident look.",
  },
  {
    id: 8,
    name: "Grey Hair Coverage",
    category: "Classic",
    price: 999,
    time: "45 - 60 min",
    image: import.meta.env.VITE_HAIR_COLOR_IMAGE_8,
    description: "Natural-looking coverage with a refreshed appearance.",
  },
];

// Hair color shades
const shades = [
  { name: "Natural Black", color: "#211916" },
  { name: "Chocolate Brown", color: "#58382B" },
  { name: "Chestnut Brown", color: "#8A5537" },
  { name: "Caramel", color: "#B88B53" },
  { name: "Golden Blonde", color: "#D8BE91" },
  { name: "Burgundy", color: "#713039" },
  { name: "Copper", color: "#B66A42" },
  { name: "Ash Brown", color: "#87766A" },
];

// Hair coloring process
const process = [
  {
    number: "01",
    title: "Consultation",
    description: "We understand your hair, preferences and desired look.",
  },
  {
    number: "02",
    title: "Shade Selection",
    description: "Choose a color with guidance from our hair experts.",
  },
  {
    number: "03",
    title: "Color Application",
    description: "Our stylists carefully apply your selected hair color.",
  },
  {
    number: "04",
    title: "Final Styling",
    description: "Complete your transformation with a beautiful finish.",
  },
];

// Why choose us
const features = [
  {
    icon: Users,
    title: "Expert Colorists",
    description: "Personalized guidance from experienced hair stylists.",
  },
  {
    icon: Palette,
    title: "Beautiful Shades",
    description: "Discover classic, natural and creative hair colors.",
  },
  {
    icon: ShieldCheck,
    title: "Care & Protection",
    description: "Hair assessment and appropriate product safety checks.",
  },
  {
    icon: Sparkles,
    title: "Premium Experience",
    description: "Professional coloring in a comfortable environment.",
  },
];

// Frequently asked questions
const faqs = [
  {
    question: "How long does hair color last?",
    answer:
      "It depends on the type of color, hair condition and your haircare routine.",
  },
  {
    question: "Can I color my hair for the first time?",
    answer:
      "Yes. Our stylist can assess your hair and recommend suitable coloring options and safety checks.",
  },
  {
    question: "Do you provide hair coloring for men?",
    answer:
      "Yes, we offer natural, grey coverage and creative hair coloring services for men.",
  },
  {
    question: "Can I choose my own hair color shade?",
    answer:
      "Yes. Our colorists can help you understand which shades are achievable for your hair.",
  },
  {
    question: "How much does hair coloring cost?",
    answer:
      "The final price depends on the coloring technique, hair length and product requirements.",
  },
];

export default function HairColoring() {
  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedShade, setSelectedShade] = useState(shades[1]);
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_HAIR_COLOR_HERO;
  const processImage = import.meta.env.VITE_HAIR_COLOR_PROCESS;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter services
  const filteredServices =
    category === "All"
      ? services
      : services.filter((item) => item.category === category);

  // GSAP page animations
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-content > *", {
          opacity: 0,
          y: 35,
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
            y: 40,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  // Filter cards animation
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".color-card",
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

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [category]);

  // Open appointment popup
  function openBooking(service = null) {
    setSelectedService(service);
    setError("");
    dialogRef.current.showModal();
  }

  // WhatsApp appointment enquiry
  function handleBooking(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const shade = form.get("shade");

    if (!whatsappNumber) {
      setError("WhatsApp number is not configured.");
      return;
    }

    const message = `Hello Delux Salon,

I would like to book a hair coloring appointment.

Name: ${name}
Mobile: ${phone}
Service: ${selectedService?.name || "Hair Color Consultation"}
Preferred Shade: ${shade}

Please share appointment availability and pricing.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const inputClass =
    "w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-[#94703D]";

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8F5EF] text-[#171513]"
    >

      {/* ================= HERO SECTION ================= */}

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">
            <Palette size={16} />
            DELUX SALON — COLOR STUDIO
          </span>

          <h1 className="mt-6 font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
            Life Is Better
            <span className="block text-[#94703D]">
              In Color.
            </span>
          </h1>

          <p className="mt-5 text-xl font-medium text-[#94703D]">
            Express Yourself. Beautifully.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            From subtle highlights to bold transformations, discover
            hair colors that complement your personality and bring
            out your natural beauty.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <a
              href="#color-services"
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#171513] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#94703D]"
            >
              Explore Hair Colors
              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-lg border border-[#94703D] px-6 py-4 text-sm font-medium text-[#94703D] transition-colors hover:bg-[#171513] hover:text-white"
            >
              Book Consultation
            </button>

          </div>

          {/* Small color shades */}

          <div className="mt-8 flex items-center gap-2">

            {shades.slice(0, 6).map((item) => (
              <span
                key={item.name}
                title={item.name}
                className="h-7 w-7 rounded-full border-2 border-white shadow-sm sm:h-9 sm:w-9"
                style={{ backgroundColor: item.color }}
              />
            ))}

            <span className="ml-2 text-xs text-stone-600">
              Find your shade
            </span>

          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-xs text-stone-600 sm:text-sm">

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              For Men & Women
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              Professional Colorists
            </span>

          </div>

        </div>

        {/* Hero image */}

        <div className="hero-image relative">

          <div className="group aspect-[4/5] max-h-[620px] overflow-hidden rounded-2xl bg-[#E9DFCE]">

            {heroImage ? (
              <img
                src={heroImage}
                alt="Beautiful professional hair coloring"
                fetchPriority="high"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Palette size={80} className="text-[#94703D]" />
              </div>
            )}

          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#171513]/90 p-5 text-white sm:right-auto">

            <p className="flex items-center gap-2 text-xs text-[#D8B77A]">
              <Sparkles size={16} />
              THE ART OF HAIR COLORING
            </p>

            <h3 className="mt-2 font-serif text-2xl">
              Color That Defines You.
            </h3>

          </div>

        </div>

      </section>

      {/* ================= COLORING SERVICES ================= */}

      <section
        id="color-services"
        className="scroll-mt-24 bg-white px-5 py-16 sm:px-8 md:py-20"
      >

        <div className="mx-auto max-w-7xl">

          <div className="reveal text-center">

            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              DISCOVER YOUR PERFECT LOOK
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Our Hair Coloring Services
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-600 sm:text-base">
              Whether you prefer a natural shade or something bold,
              explore coloring services designed around your style.
            </p>

          </div>

          {/* Category filter */}

          <div className="my-9 flex flex-wrap justify-center gap-3">

            {["All", "Classic", "Highlights", "Fashion", "Men"].map(
              (item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-5 py-3 text-sm font-medium transition-colors ${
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

          {/* Services cards */}

          <div
            ref={cardsRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >

            {filteredServices.map((item) => (

              <article
                key={item.id}
                className="color-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9DFCE]">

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
                      <Palette size={45} className="text-[#94703D]" />
                    </div>
                  )}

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
                      onClick={() => openBooking(item)}
                      aria-label={`Book ${item.name}`}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#171513] text-white transition-colors hover:bg-[#94703D]"
                    >
                      <ArrowUpRight size={22} />
                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-8 text-center text-xs leading-6 text-stone-500">
            Final prices may vary depending on hair length, condition
            and coloring requirements.
          </p>

        </div>

      </section>

      {/* ================= COLOR SHADE SELECTOR ================= */}

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">

        <div className="reveal text-center">

          <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
            YOUR COLOR. YOUR PERSONALITY.
          </span>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Discover Your Signature Shade
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
            Explore our beautiful color palette and find a shade
            that matches your personality.
          </p>

        </div>

        <div className="reveal mt-10 grid items-center gap-8 rounded-2xl border border-[#D8B77A]/50 bg-white p-5 sm:p-8 lg:grid-cols-2 lg:p-10">

          {/* Selected color preview */}

          <div
            className="flex min-h-[260px] items-center justify-center rounded-2xl transition-colors duration-500 sm:min-h-[320px]"
            style={{ backgroundColor: selectedShade.color }}
          >

            <div className="rounded-xl bg-black/65 px-6 py-5 text-center text-white">

              <Palette size={32} className="mx-auto mb-3" />

              <p className="text-xs tracking-widest">
                SELECTED SHADE
              </p>

              <h3 className="mt-2 font-serif text-3xl" aria-live="polite">
                {selectedShade.name}
              </h3>

            </div>

          </div>

          {/* Color options */}

          <div>

            <h3 className="font-serif text-3xl">
              Choose Your Color
            </h3>

            <p className="mt-3 text-sm leading-6 text-stone-600">
              Click on your favorite shade to explore the color.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">

              {shades.map((item) => (

                <button
                  type="button"
                  key={item.name}
                  aria-pressed={selectedShade.name === item.name}
                  onClick={() => setSelectedShade(item)}
                  className="group flex flex-col items-center gap-2"
                >

                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-full border-4 transition-all duration-300 motion-safe:group-hover:scale-110 sm:h-16 sm:w-16 ${
                      selectedShade.name === item.name
                        ? "border-[#D8B77A]"
                        : "border-stone-100"
                    }`}
                    style={{ backgroundColor: item.color }}
                  >

                    {selectedShade.name === item.name && (
                      <CheckCircle size={23} className="text-white drop-shadow-md" />
                    )}

                  </span>

                  <span className="text-center text-xs text-stone-600">
                    {item.name}
                  </span>

                </button>

              ))}

            </div>

            <button
              type="button"
              onClick={() => openBooking()}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#171513] px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#94703D]"
            >
              Book With This Shade
              <ArrowRight size={18} />
            </button>

            <p className="mt-3 text-xs leading-5 text-stone-500">
              Shades are illustrative. Actual results depend on your
              natural hair color and condition.
            </p>

          </div>

        </div>

      </section>

      {/* ================= HAIR COLORING PROCESS ================= */}

      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">

          <div className="reveal group aspect-[4/5] max-h-[650px] overflow-hidden rounded-2xl bg-[#E9DFCE]">

            {processImage ? (
              <img
                src={processImage}
                alt="Professional stylist applying hair color"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Palette size={70} className="text-[#94703D]" />
              </div>
            )}

          </div>

          <div className="reveal">

            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              FROM CONSULTATION TO TRANSFORMATION
            </span>

            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Beautiful Color.
              <span className="block text-[#94703D]">
                Professional Care.
              </span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
              We believe that beautiful hair begins with understanding
              your needs. Every step of our coloring process is
              designed around your desired look.
            </p>

            <div className="mt-8 space-y-6">

              {process.map((item) => (

                <div
                  key={item.number}
                  className="group flex items-start gap-5"
                >

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D8B77A] bg-[#F8F5EF] font-serif text-xl text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-white">
                    {item.number}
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

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">

        <div className="reveal mb-10 text-center">

          <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
            THE DELUX EXPERIENCE
          </span>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            More Than Just Hair Color
          </h2>

          <p className="mt-4 text-sm text-stone-600 sm:text-base">
            Personalized care for every hair transformation.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="reveal group rounded-2xl border border-stone-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D8B77A]/20 text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-[#D8B77A]">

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

      </section>

      {/* ================= FAQ SECTION ================= */}

      <section className="bg-white px-5 py-16 sm:px-8 md:py-20">

        <div className="mx-auto max-w-3xl">

          <div className="reveal mb-10 text-center">

            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              EVERYTHING YOU NEED TO KNOW
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Frequently Asked Questions
            </h2>

          </div>

          <div className="reveal space-y-3">

            {faqs.map((item) => (

              <details
                key={item.question}
                name="hair-color-faq"
                className="group rounded-xl border border-stone-200 bg-[#F8F5EF]"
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

        </div>

      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="bg-[#171513] px-5 py-16 text-center md:py-20">

        <div className="reveal">

          <Sparkles size={40} className="mx-auto text-[#D8B77A]" />

          <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
            Ready For A Color
            <span className="block text-[#D8B77A]">
              Transformation?
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-stone-300 sm:text-base">
            Let our professional colorists help you find a beautiful
            shade that reflects who you are.
          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D8B77A] px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            Book Your Consultation
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* ================= APPOINTMENT POPUP ================= */}

      <dialog
        ref={dialogRef}
        aria-labelledby="color-booking-title"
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

        <Palette size={32} className="text-[#94703D]" />

        <h2
          id="color-booking-title"
          className="mt-4 font-serif text-3xl"
        >
          Book Appointment
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Let's find your perfect hair color.
        </p>

        <div className="my-5 rounded-lg bg-[#F8F5EF] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-semibold text-[#94703D]">
            {selectedService?.name || "Hair Color Consultation"}
          </h3>

          {selectedService && (
            <p className="mt-1 text-sm">
              From ₹{selectedService.price.toLocaleString("en-IN")}
            </p>
          )}

        </div>

        <form onSubmit={handleBooking} className="space-y-4">

          <div>
            <label htmlFor="color-name" className="mb-2 block text-sm">
              Full Name
            </label>

            <input
              id="color-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="color-phone" className="mb-2 block text-sm">
              Mobile Number
            </label>

            <input
              id="color-phone"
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
            <label htmlFor="color-shade" className="mb-2 block text-sm">
              Preferred Hair Color
            </label>

            <select
              id="color-shade"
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

          <button
            type="submit"
            className="w-full rounded-lg bg-[#171513] py-4 text-sm font-semibold text-white transition-colors hover:bg-[#94703D]"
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