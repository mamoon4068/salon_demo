import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Crown,
  Heart,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Check,
  CalendarDays,
  ShieldCheck,
  Users,
  ChevronDown,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Makeup services
const services = [
  {
    id: 1,
    name: "HD Bridal Makeup",
    category: "Bridal",
    price: 7999,
    time: "120 - 180 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_1,
    description: "A beautifully refined bridal look for your special day.",
  },
  {
    id: 2,
    name: "Airbrush Bridal Makeup",
    category: "Bridal",
    price: 11999,
    time: "120 - 180 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_2,
    description: "Lightweight makeup with a smooth and seamless finish.",
  },
  {
    id: 3,
    name: "Engagement Makeup",
    category: "Engagement",
    price: 3999,
    time: "90 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_3,
    description: "An elegant and glowing look for your engagement ceremony.",
  },
  {
    id: 4,
    name: "Party Makeup",
    category: "Party",
    price: 1499,
    time: "45 - 60 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_4,
    description: "Beautiful makeup for parties and special celebrations.",
  },
  {
    id: 5,
    name: "Reception Makeup",
    category: "Bridal",
    price: 5999,
    time: "90 - 120 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_5,
    description: "A glamorous and sophisticated reception look.",
  },
  {
    id: 6,
    name: "Haldi & Mehndi Makeup",
    category: "Pre-Wedding",
    price: 2499,
    time: "60 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_6,
    description: "Fresh and colorful makeup for pre-wedding celebrations.",
  },
  {
    id: 7,
    name: "Natural & Nude Makeup",
    category: "Party",
    price: 1999,
    time: "60 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_7,
    description: "Soft, minimal makeup that enhances your natural features.",
  },
  {
    id: 8,
    name: "Groom Makeup",
    category: "Groom",
    price: 2999,
    time: "60 min",
    image: import.meta.env.VITE_MAKEUP_IMAGE_8,
    description: "Natural grooming and a polished finish for your wedding.",
  },
];

// Bridal packages
const packages = [
  {
    name: "Classic Bride",
    price: 9999,
    description: "Elegant beauty for your special day.",
    features: [
      "HD Bridal Makeup",
      "Bridal Hairstyling",
      "Saree or Lehenga Draping",
      "False Eyelashes",
      "Bridal Consultation",
    ],
  },
  {
    name: "Royal Bride",
    price: 14999,
    popular: true,
    description: "A complete premium bridal experience.",
    features: [
      "Premium Bridal Makeup",
      "Advanced Bridal Hairstyling",
      "Saree or Lehenga Draping",
      "Premium Eyelashes",
      "Hair Accessories",
      "Pre-Bridal Consultation",
      "Makeup Trial",
    ],
  },
  {
    name: "Luxury Bride",
    price: 24999,
    description: "Luxury care for your unforgettable moments.",
    features: [
      "Airbrush Bridal Makeup",
      "Luxury Bridal Hairstyling",
      "Premium Makeup Products",
      "Hair Accessories & Eyelashes",
      "Engagement Makeup",
      "Pre-Bridal Consultation",
      "Makeup Trial",
      "Saree or Lehenga Draping",
    ],
  },
];

// Gallery images
const gallery = [
  {
    title: "Traditional Bridal Look",
    image: import.meta.env.VITE_BRIDAL_GALLERY_1,
  },
  {
    title: "Modern Bridal Look",
    image: import.meta.env.VITE_BRIDAL_GALLERY_2,
  },
  {
    title: "Soft Glam Makeup",
    image: import.meta.env.VITE_BRIDAL_GALLERY_3,
  },
  {
    title: "Royal Wedding Look",
    image: import.meta.env.VITE_BRIDAL_GALLERY_4,
  },
];

// Bridal preparation process
const steps = [
  {
    title: "Personal Consultation",
    description: "We discuss your outfit, preferences and wedding theme.",
  },
  {
    title: "Look & Style Selection",
    description: "Choose makeup shades and hairstyles that complement you.",
  },
  {
    title: "Makeup & Hairstyling",
    description: "Our artists carefully create your selected bridal look.",
  },
  {
    title: "The Final Touch",
    description: "Complete your look with finishing touches and accessories.",
  },
];

// Why choose us
const features = [
  {
    icon: Users,
    title: "Expert Makeup Artists",
    description: "Professional artists who understand your individual style.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description: "Quality makeup products selected for your desired finish.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Care",
    description: "Clean brushes, sanitized tools and thoughtful beauty care.",
  },
  {
    icon: Heart,
    title: "Personalized Looks",
    description: "Makeup designed around your personality and occasion.",
  },
];

// Frequently asked questions
const faqs = [
  {
    question: "How early should I book my bridal makeup?",
    answer:
      "We recommend booking early, especially during wedding season, to secure your preferred date.",
  },
  {
    question: "Do you provide bridal makeup trials?",
    answer:
      "Makeup trials are included in selected bridal packages. Contact our team for details.",
  },
  {
    question: "What is the difference between HD and airbrush makeup?",
    answer:
      "HD makeup uses products designed for a refined camera-ready finish. Airbrush makeup uses a specialized spray application technique.",
  },
  {
    question: "Is hairstyling included in bridal packages?",
    answer:
      "Yes, our listed bridal packages include hairstyling and outfit draping.",
  },
  {
    question: "Do you provide makeup services for grooms?",
    answer:
      "Yes, we offer grooming and natural makeup services for grooms.",
  },
  {
    question: "Can I customize my bridal package?",
    answer:
      "Yes, speak with our team about your requirements and preferred services.",
  },
];

// Common image component
function MakeupImage({ src, alt, hero = false }) {
  return src ? (
    <img
      src={src}
      alt={alt}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
      decoding="async"
      className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
    />
  ) : (
    <div className="flex h-full items-center justify-center bg-[#EBD5D2]">
      <Sparkles size={60} className="text-[#94703D]" />
    </div>
  );
}

export default function MakeupBridal() {
  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_BRIDAL_HERO;
  const processImage = import.meta.env.VITE_BRIDAL_PROCESS;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter makeup services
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
            y: 35,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              once: true,
            },
          });
        });
      },
      pageRef
    );

    return () => mm.revert();
  }, []);

  // Animation on category change
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".makeup-card",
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

  // Send booking enquiry on WhatsApp
  function handleBooking(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");
    const date = form.get("date");
    const occasion = form.get("occasion");

    if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
      setError("Please configure a valid WhatsApp number.");
      return;
    }

    const message = `Hello Delux Salon,

I would like to book a makeup appointment.

Name: ${name}
Mobile: ${phone}
Service: ${selectedService?.name || "Bridal Consultation"}
Occasion: ${occasion}
Event Date: ${date}

Please share availability and further details.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  // Prevent selection of past dates
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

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
    "w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-[#94703D] focus:ring-1 focus:ring-[#94703D]";

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8F5EF] text-[#171513]"
    >

      {/* ================ HERO SECTION ================ */}

      <section
        className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20`}
      >

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">
            <Crown size={17} className="shrink-0" />
            DELUX SALON — BRIDAL STUDIO
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">

            Every Bride.

            <span className="block text-[#94703D]">
              A Beautiful Story.
            </span>

          </h1>

          <p className="mt-5 text-lg font-medium text-[#94703D] sm:text-xl">
            Your Day. Your Beauty. Your Moment.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            From timeless bridal beauty to elegant party makeup,
            our professional artists create personalized looks
            that make every special moment even more memorable.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <a
              href="#makeup-services"
              className={primaryBtn}
            >
              Explore Makeup Services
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

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-stone-600 sm:text-sm">

            {[
              "HD & Airbrush Makeup",
              "Professional Artists",
              "Personalized Bridal Looks",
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

          <div className="group aspect-[4/5] max-h-162.5 overflow-hidden rounded-2xl">

            <MakeupImage
              src={heroImage}
              alt="Elegant bridal makeup at Delux Salon"
              hero
            />

          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#171513]/90 p-4 text-white sm:right-auto sm:p-6">

            <p className="flex items-center gap-2 text-xs text-[#D8B77A]">
              <Sparkles size={17} />
              THE ART OF BRIDAL BEAUTY
            </p>

            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              Beautiful Moments. Timeless Memories.
            </h3>

          </div>

        </div>

      </section>

      {/* ================ MAKEUP SERVICES ================ */}

      <section
        id="makeup-services"
        className="scroll-mt-24 bg-white py-14 md:py-20"
      >

        <div className={container}>

          <div className="reveal text-center">

            <span className={subtitle}>
              MAKEUP FOR EVERY OCCASION
            </span>

            <h2 className={`${heading} mt-4`}>
              Discover Your Perfect Look
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
              Whether it is your wedding, engagement or a special
              celebration, discover makeup that feels truly like you.
            </p>

          </div>

          {/* Category buttons */}

          <div className="my-9 flex flex-wrap justify-center gap-3">

            {[
              "All",
              "Bridal",
              "Engagement",
              "Party",
              "Pre-Wedding",
              "Groom",
            ].map((item) => (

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

                {item === "All" ? "All Looks" : item}

              </button>

            ))}

          </div>

          {/* Makeup service cards */}

          <div
            ref={cardsRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >

            {filteredServices.map((item) => (

              <article
                key={item.id}
                className="makeup-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-[4/5] overflow-hidden">

                  <MakeupImage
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

          <p className="mt-7 text-center text-xs leading-6 text-stone-500">
            Final pricing may vary depending on your requirements,
            location and selected makeup products.
          </p>

        </div>

      </section>

      {/* ================ BRIDAL PACKAGES ================ */}

      <section
        id="bridal-packages"
        className={`${container} scroll-mt-24 py-14 md:py-20`}
      >

        <div className="reveal mb-14 text-center">

          <span className={subtitle}>
            YOUR WEDDING. YOUR PERFECT PACKAGE.
          </span>

          <h2 className={`${heading} mt-4`}>
            Exclusive Bridal Packages
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
            Choose a bridal beauty experience that fits your
            wedding style and preferences.
          </p>

        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">

          {packages.map((item) => (

            <article
              key={item.name}
              className={`reveal relative flex flex-col rounded-2xl border p-7 transition-shadow duration-300 hover:shadow-xl lg:p-8 ${
                item.popular
                  ? "border-[#D8B77A] bg-[#171513] text-white shadow-lg"
                  : "border-[#D8B77A]/50 bg-white"
              }`}
            >

              {item.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#D8B77A] px-5 py-2 text-xs font-bold tracking-wider text-black">
                  RECOMMENDED PACKAGE
                </span>
              )}

              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B77A]/20 text-[#B89151]">
                <Crown size={30} />
              </div>

              <h3 className="font-serif text-3xl">
                {item.name}
              </h3>

              <p
                className={`mt-3 text-sm leading-6 ${
                  item.popular
                    ? "text-stone-300"
                    : "text-stone-600"
                }`}
              >
                {item.description}
              </p>

              <div className="mt-6">

                <p className="text-xs opacity-70">
                  Starting from
                </p>

                <span className="font-serif text-4xl">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>

              </div>

              <div className="my-6 h-px bg-[#D8B77A]/30" />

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
                className={`flex w-full items-center justify-center gap-3 rounded-lg py-4 text-sm font-semibold transition-colors ${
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

        <p className="mt-7 text-center text-xs leading-6 text-stone-500">
          Contact our team for customized bridal packages and
          event-specific requirements.
        </p>

      </section>

      {/* ================ BRIDAL GALLERY ================ */}

      <section className="bg-white py-14 md:py-20">

        <div className={container}>

          <div className="reveal mb-10 text-center">

            <span className={subtitle}>
              BEAUTY IN EVERY DETAIL
            </span>

            <h2 className={`${heading} mt-4`}>
              Bridal Look Inspiration
            </h2>

            <p className="mt-4 text-sm text-stone-600 sm:text-base">
              Discover beautiful looks for your unforgettable moments.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {gallery.map((item) => (

              <div
                key={item.title}
                className="reveal group relative aspect-[3/4] overflow-hidden rounded-2xl"
              >

                <MakeupImage
                  src={item.image}
                  alt={item.title}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white transition-transform duration-300 motion-safe:group-hover:-translate-y-2">

                  <Sparkles
                    size={20}
                    className="mb-3 text-[#D8B77A]"
                  />

                  <h3 className="font-serif text-xl">
                    {item.title}
                  </h3>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================ BRIDAL PROCESS ================ */}

      <section
        className={`${container} grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16`}
      >

        <div className="reveal group aspect-[4/5] max-h-[650px] overflow-hidden rounded-2xl">

          <MakeupImage
            src={processImage}
            alt="Professional bridal makeup artist preparing a bride"
          />

        </div>

        <div className="reveal">

          <span className={subtitle}>
            YOUR JOURNEY TO THE PERFECT LOOK
          </span>

          <h2 className={`${heading} mt-4 leading-tight`}>

            Beautiful Beginnings.

            <span className="block text-[#94703D]">
              Unforgettable Moments.
            </span>

          </h2>

          <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
            Every bride has a unique vision. We make your beauty
            journey comfortable and personalized, from the first
            consultation to the final touch.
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
            Start Your Bridal Journey
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* ================ WHY CHOOSE US ================ */}

      <section className="bg-white py-14 md:py-20">

        <div className={container}>

          <div className="reveal mb-10 text-center">

            <span className={subtitle}>
              THE DELUX EXPERIENCE
            </span>

            <h2 className={`${heading} mt-4`}>
              More Than Just Makeup
            </h2>

            <p className="mt-4 text-sm text-stone-600 sm:text-base">
              Beauty, confidence and a personal touch for your special day.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {features.map((item) => {
              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className="reveal group rounded-2xl border border-stone-200 bg-[#F8F5EF] p-6 transition-shadow duration-300 hover:shadow-lg"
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

        </div>

      </section>

      {/* ================ FAQ SECTION ================ */}

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-8 md:py-20">

        <div className="reveal mb-10 text-center">

          <span className={subtitle}>
            EVERYTHING YOU NEED TO KNOW
          </span>

          <h2 className={`${heading} mt-4`}>
            Frequently Asked Questions
          </h2>

        </div>

        <div className="reveal space-y-3">

          {faqs.map((item) => (

            <details
              key={item.question}
              name="bridal-faq"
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

      <section className="bg-[#171513] px-5 py-16 text-center md:py-24">

        <div className="reveal">

          <Crown
            size={45}
            className="mx-auto text-[#D8B77A]"
          />

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">

            Your Dream Bridal Look

            <span className="block text-[#D8B77A]">
              Awaits.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-stone-300 sm:text-base">
            Let us be a part of your most beautiful moments.
            Book your bridal consultation and discover a look
            created especially for you.
          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#D8B77A] px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >

            <CalendarDays size={19} />
            Book Your Bridal Consultation

          </button>

        </div>

      </section>

      {/* ================ BOOKING POPUP ================ */}

      <dialog
        ref={dialogRef}
        aria-labelledby="bridal-booking-title"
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

        <Crown size={32} className="text-[#94703D]" />

        <h2
          id="bridal-booking-title"
          className="mt-4 font-serif text-3xl"
        >
          Book Your Special Day
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Share your details and let us plan your perfect look.
        </p>

        <div className="my-5 rounded-lg bg-[#F8F5EF] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-semibold text-[#94703D]">
            {selectedService?.name || "Bridal Consultation"}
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
              htmlFor="bridal-name"
              className="mb-2 block text-sm"
            >
              Full Name
            </label>

            <input
              id="bridal-name"
              name="name"
              type="text"
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputClass}
            />

          </div>

          <div>

            <label
              htmlFor="bridal-phone"
              className="mb-2 block text-sm"
            >
              Mobile Number
            </label>

            <input
              id="bridal-phone"
              name="phone"
              type="tel"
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
              htmlFor="bridal-occasion"
              className="mb-2 block text-sm"
            >
              Select Occasion
            </label>

            <select
              id="bridal-occasion"
              name="occasion"
              required
              className={inputClass}
              defaultValue=""
            >

              <option value="" disabled>
                Select your occasion
              </option>

              <option value="Wedding">Wedding</option>
              <option value="Engagement">Engagement</option>
              <option value="Reception">Reception</option>
              <option value="Haldi">Haldi</option>
              <option value="Mehndi">Mehndi</option>
              <option value="Party">Party</option>
              <option value="Other">Other</option>

            </select>

          </div>

          <div>

            <label
              htmlFor="bridal-date"
              className="mb-2 block text-sm"
            >
              Event Date
            </label>

            <input
              id="bridal-date"
              name="date"
              type="date"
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