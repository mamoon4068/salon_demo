import { useEffect, useRef, useState } from "react";
import {
  Leaf,
  Flower2,
  Heart,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Check,
  ShieldCheck,
  Users,
  ChevronDown,
  CalendarDays,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Spa services
const services = [
  {
    id: 1,
    name: "Swedish Massage",
    category: "Massage",
    price: 1499,
    time: "60 min",
    image: import.meta.env.VITE_SPA_IMAGE_1,
    description:
      "Gentle massage techniques for a relaxing body care experience.",
  },
  {
    id: 2,
    name: "Deep Tissue Massage",
    category: "Massage",
    price: 1999,
    time: "60 min",
    image: import.meta.env.VITE_SPA_IMAGE_2,
    description:
      "Focused massage with deeper pressure for muscle tension.",
  },
  {
    id: 3,
    name: "Aromatherapy Massage",
    category: "Wellness",
    price: 1799,
    time: "60 min",
    image: import.meta.env.VITE_SPA_IMAGE_3,
    description:
      "A soothing massage experience with aromatic essential oils.",
  },
  {
    id: 4,
    name: "Hot Stone Massage",
    category: "Massage",
    price: 2499,
    time: "75 min",
    image: import.meta.env.VITE_SPA_IMAGE_4,
    description:
      "A comforting massage experience using gently warmed stones.",
  },
  {
    id: 5,
    name: "Head & Shoulder Massage",
    category: "Massage",
    price: 699,
    time: "30 min",
    image: import.meta.env.VITE_SPA_IMAGE_5,
    description:
      "Take a relaxing break from your busy everyday routine.",
  },
  {
    id: 6,
    name: "Body Polishing",
    category: "Body Care",
    price: 1999,
    time: "60 min",
    image: import.meta.env.VITE_SPA_IMAGE_6,
    description:
      "Gentle exfoliation for smooth and refreshed-looking skin.",
  },
  {
    id: 7,
    name: "Foot Massage",
    category: "Wellness",
    price: 799,
    time: "30 min",
    image: import.meta.env.VITE_SPA_IMAGE_7,
    description:
      "Relax your tired feet with personalized massage care.",
  },
  {
    id: 8,
    name: "Body Scrub & Moisturizing",
    category: "Body Care",
    price: 1499,
    time: "45 min",
    image: import.meta.env.VITE_SPA_IMAGE_8,
    description:
      "Refreshing body exfoliation followed by moisturizing care.",
  },
];

// Wellness packages
const packages = [
  {
    name: "Refresh",
    price: 1999,
    time: "90 min",
    description: "A refreshing escape from everyday life.",
    features: [
      "60-Minute Swedish Massage",
      "30-Minute Foot Massage",
      "Herbal Welcome Drink",
      "Personalized Consultation",
    ],
  },
  {
    name: "Rejuvenate",
    price: 3499,
    time: "120 min",
    popular: true,
    description: "A complete relaxation experience.",
    features: [
      "60-Minute Aromatherapy Massage",
      "30-Minute Body Scrub",
      "30-Minute Head Massage",
      "Herbal Welcome Drink",
      "Personalized Consultation",
    ],
  },
  {
    name: "Luxury Escape",
    price: 5999,
    time: "180 min",
    description: "An extended premium wellness experience.",
    features: [
      "75-Minute Hot Stone Massage",
      "60-Minute Body Polishing",
      "30-Minute Foot Massage",
      "15-Minute Head Massage",
      "Herbal Welcome Drink",
      "Personalized Consultation",
    ],
  },
];

// Why choose us
const features = [
  {
    icon: Leaf,
    title: "Thoughtful Care",
    description:
      "Products and services selected around your preferences.",
  },
  {
    icon: Users,
    title: "Professional Therapists",
    description:
      "Personalized attention throughout your spa experience.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    description:
      "Clean equipment, fresh towels and a comfortable environment.",
  },
  {
    icon: Heart,
    title: "Peaceful Environment",
    description:
      "A welcoming space to unwind and take time for yourself.",
  },
];

// Spa process
const steps = [
  {
    title: "Personal Consultation",
    description:
      "We understand your preferences, comfort and wellness needs.",
  },
  {
    title: "Choose Your Experience",
    description:
      "Select a spa service or package that suits you.",
  },
  {
    title: "Relax & Unwind",
    description:
      "Enjoy your selected service in a peaceful environment.",
  },
  {
    title: "Refresh & Reconnect",
    description:
      "Finish your session with time to relax and refresh.",
  },
];

// Frequently asked questions
const faqs = [
  {
    question: "Do I need to book a spa appointment in advance?",
    answer:
      "Advance booking is recommended to arrange your preferred service and time.",
  },
  {
    question: "Are spa services available for both men and women?",
    answer:
      "Yes, our spa and wellness services are available for both men and women.",
  },
  {
    question: "Which massage should I choose?",
    answer:
      "Our team can explain the available massage styles and help you choose according to your comfort and preferences.",
  },
  {
    question: "Can I customize my wellness package?",
    answer:
      "Contact our salon team to discuss customized services and packages.",
  },
  {
    question: "How long does a spa session take?",
    answer:
      "Individual services generally take 30 to 75 minutes. Wellness packages may take longer.",
  },
  {
    question: "What should I tell my therapist before a session?",
    answer:
      "Please inform your therapist about allergies, injuries, pregnancy or existing health conditions. Some services may require medical clearance.",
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
  "inline-flex items-center justify-center gap-3 rounded-lg bg-[#35432C] px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#171513]";

const inputClass =
  "w-full min-w-0 rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-[#65745A] focus:ring-1 focus:ring-[#65745A]";

// Reusable image component
function SpaImage({ src, alt, hero = false }) {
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
    <div className="flex h-full items-center justify-center bg-[#E8EBE2]">
      <Flower2 size={65} className="text-[#65745A]" />
    </div>
  );
}

// Reusable section heading
function SectionHeading({ label, title, description }) {
  return (
    <div className="reveal mb-10 text-center">

      <span className={subtitle}>
        {label}
      </span>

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

export default function SpaWellness() {
  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_SPA_HERO;
  const processImage = import.meta.env.VITE_SPA_PROCESS;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter spa services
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

        // Scroll animation
        gsap.utils
          .toArray(".reveal", pageRef.current)
          .forEach((item) => {
            gsap.from(item, {
              opacity: 0,
              y: 30,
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

  // Service filter animation
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".spa-card",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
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

    const name = form.get("name");
    const phone = form.get("phone");
    const date = form.get("date");
    const time = form.get("time");

    if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
      setError("Please configure a valid WhatsApp number.");
      return;
    }

    const message = `Hello Delux Salon,

I would like to book a spa appointment.

Name: ${name}
Mobile: ${phone}
Service: ${selectedService?.name || "Spa Consultation"}
Preferred Date: ${date}
Preferred Time: ${time}

Please confirm your availability.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  // Prevent past date selection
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
        className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20`}
      >

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">

            <Leaf size={17} className="shrink-0" />

            DELUX SALON — SPA & WELLNESS

          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">

            Relax Your Body.

            <span className="block text-[#65745A]">
              Renew Your Soul.
            </span>

          </h1>

          <p className="mt-5 text-lg font-medium text-[#94703D] sm:text-xl">
            A Little Time. Just For You.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            Step away from your busy routine and discover a peaceful
            space for relaxation, personal care and wellness.
            Let every moment be about you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <a
              href="#spa-services"
              className={primaryBtn}
            >
              Explore Spa Services
              <ArrowRight size={18} />
            </a>

            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-lg border border-[#65745A] px-6 py-4 text-sm font-medium text-[#35432C] transition-colors hover:bg-[#35432C] hover:text-white"
            >
              Book Appointment
            </button>

          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-stone-600 sm:text-sm">

            {[
              "For Men & Women",
              "Personalized Care",
              "Peaceful Experience",
            ].map((item) => (

              <span
                key={item}
                className="flex items-center gap-2"
              >
                <Check
                  size={17}
                  className="text-[#65745A]"
                />

                {item}

              </span>

            ))}

          </div>

        </div>

        {/* Hero image */}

        <div className="hero-image relative">

          <div className="group aspect-[5/4] max-h-[620px] overflow-hidden rounded-2xl lg:aspect-[4/5]">

            <SpaImage
              src={heroImage}
              alt="Relaxing spa and wellness experience"
              hero
            />

          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#35432C]/95 p-5 text-white sm:right-auto">

            <p className="flex items-center gap-2 text-xs text-[#D8B77A]">

              <Flower2 size={17} />

              YOUR PERSONAL WELLNESS SPACE

            </p>

            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              Relax. Restore. Reconnect.
            </h3>

          </div>

        </div>

      </section>

      {/* ================ WELLNESS HIGHLIGHTS ================ */}

      <section className="bg-[#E8EBE2] py-8">

        <div className={`${container} grid grid-cols-2 gap-6 lg:grid-cols-4`}>

          {[
            { icon: Leaf, title: "Natural Care" },
            { icon: Flower2, title: "Relaxation" },
            { icon: Heart, title: "Personal Wellness" },
            { icon: ShieldCheck, title: "Hygiene & Comfort" },
          ].map((item) => {
            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="reveal flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
              >

                <Icon
                  size={30}
                  className="shrink-0 text-[#65745A]"
                />

                <h3 className="text-sm font-medium text-[#35432C] sm:text-base">
                  {item.title}
                </h3>

              </div>

            );
          })}

        </div>

      </section>

      {/* ================ SPA SERVICES ================ */}

      <section
        id="spa-services"
        className="scroll-mt-24 bg-white py-14 md:py-20"
      >

        <div className={container}>

          <SectionHeading
            label="YOUR JOURNEY TO RELAXATION"
            title="Discover Our Wellness Services"
            description="From soothing massages to refreshing body care, discover experiences designed around your comfort."
          />

          {/* Category filter */}

          <div className="mb-9 flex flex-wrap justify-center gap-3">

            {[
              "All",
              "Massage",
              "Body Care",
              "Wellness",
            ].map((item) => (

              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-3 text-sm font-medium transition-colors duration-300 ${
                  category === item
                    ? "border-[#35432C] bg-[#35432C] text-white"
                    : "border-stone-300 text-stone-600 hover:border-[#65745A] hover:text-[#35432C]"
                }`}
              >

                {item === "All" ? "All Services" : item}

              </button>

            ))}

          </div>

          {/* Spa service cards */}

          <div
            ref={cardsRef}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >

            {filteredServices.map((item) => (

              <article
                key={item.id}
                className="spa-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

                  <SpaImage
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
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#35432C] text-white transition-colors hover:bg-[#94703D]"
                    >

                      <ArrowUpRight size={22} />

                    </button>

                  </div>

                </div>

              </article>

            ))}

          </div>

          <p className="mt-7 text-center text-xs leading-6 text-stone-500">
            Final prices may vary depending on your selected
            service and requirements.
          </p>

        </div>

      </section>

      {/* ================ WELLNESS PACKAGES ================ */}

      <section
        id="wellness-packages"
        className={`${container} scroll-mt-24 py-14 md:py-20`}
      >

        <SectionHeading
          label="A LITTLE EXTRA CARE"
          title="Signature Wellness Packages"
          description="Make time for yourself with thoughtfully designed spa and relaxation packages."
        />

        <div className="grid items-stretch gap-8 pt-4 md:grid-cols-2 lg:grid-cols-3">

          {packages.map((item) => (

            <article
              key={item.name}
              className={`reveal relative flex flex-col rounded-2xl border p-6 transition-shadow duration-300 hover:shadow-xl sm:p-8 ${
                item.popular
                  ? "border-[#D8B77A] bg-[#35432C] text-white shadow-lg"
                  : "border-[#D8B77A]/50 bg-white"
              }`}
            >

              {item.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#D8B77A] px-5 py-2 text-xs font-bold tracking-wider text-black">

                  SIGNATURE PACKAGE

                </span>
              )}

              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B77A]/20">

                <Flower2
                  size={30}
                  className={item.popular
                    ? "text-[#D8B77A]"
                    : "text-[#94703D]"}
                />

              </div>

              <h3 className="font-serif text-3xl">
                {item.name}
              </h3>

              <p
                className={`mt-3 text-sm leading-6 ${
                  item.popular
                    ? "text-stone-200"
                    : "text-stone-600"
                }`}
              >
                {item.description}
              </p>

              <div className="mt-6">

                <p className="text-xs opacity-80">
                  Starting from
                </p>

                <span className="font-serif text-4xl">
                  ₹{item.price.toLocaleString("en-IN")}
                </span>

              </div>

              <p className="mt-3 flex items-center gap-2 text-sm">

                <Clock size={16} />

                {item.time}

              </p>

              <div className="my-6 h-px bg-[#D8B77A]/40" />

              <ul className="mb-8 flex-1 space-y-4">

                {item.features.map((feature) => (

                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-6"
                  >

                    <Check
                      size={18}
                      className={`mt-1 shrink-0 ${
                        item.popular
                          ? "text-[#D8B77A]"
                          : "text-[#65745A]"
                      }`}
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
                    : "bg-[#35432C] text-white hover:bg-[#171513]"
                }`}
              >

                Book This Package

                <ArrowRight size={18} />

              </button>

            </article>

          ))}

        </div>

      </section>

      {/* ================ SPA EXPERIENCE ================ */}

      <section className="bg-white py-14 md:py-20">

        <div
          className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >

          <div className="reveal group aspect-[4/5] max-h-[620px] overflow-hidden rounded-2xl">

            <SpaImage
              src={processImage}
              alt="Peaceful spa and wellness salon environment"
            />

          </div>

          <div className="reveal">

            <span className={subtitle}>
              YOUR PERSONAL WELLNESS JOURNEY
            </span>

            <h2 className={`${heading} mt-4 leading-tight`}>

              Escape The Everyday.

              <span className="block text-[#65745A]">
                Embrace The Calm.
              </span>

            </h2>

            <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
              Wellness begins with taking time for yourself.
              At Delux Salon, we focus on making your spa experience
              comfortable, peaceful and personalized.
            </p>

            <div className="mt-8 space-y-6">

              {steps.map((item, index) => (

                <div
                  key={item.title}
                  className="group flex items-start gap-4 sm:gap-5"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#65745A]/40 bg-[#E8EBE2] font-serif text-xl text-[#35432C] transition-colors group-hover:bg-[#35432C] group-hover:text-white sm:h-14 sm:w-14">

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

              Begin Your Wellness Journey

              <ArrowRight size={18} />

            </button>

          </div>

        </div>

      </section>

      {/* ================ WHY CHOOSE US ================ */}

      <section className={`${container} py-14 md:py-20`}>

        <SectionHeading
          label="THE DELUX EXPERIENCE"
          title="More Than Just A Spa"
          description="A peaceful space, personalized attention and a little time for yourself."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {
            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="reveal group rounded-2xl border border-stone-200 bg-white p-6 transition-shadow duration-300 hover:shadow-lg"
              >

                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#E8EBE2] text-[#65745A] transition-colors group-hover:bg-[#35432C] group-hover:text-[#D8B77A]">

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

      {/* ================ WELLNESS QUOTE ================ */}

      <section className="bg-[#E8EBE2] px-5 py-14 text-center md:py-20">

        <div className="reveal mx-auto max-w-3xl">

          <Leaf
            size={40}
            className="mx-auto text-[#65745A]"
          />

          <h2 className="mt-5 font-serif text-3xl leading-relaxed text-[#35432C] sm:text-4xl lg:text-5xl">

            Taking Care Of Yourself Is Not A Luxury.
            It's A Part Of Living Well.

          </h2>

          <p className="mt-5 text-xs font-medium tracking-[3px] text-[#65745A]">

            DELUX SALON & WELLNESS

          </p>

        </div>

      </section>

      {/* ================ FAQ SECTION ================ */}

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-8 md:py-20">

        <SectionHeading
          label="EVERYTHING YOU NEED TO KNOW"
          title="Frequently Asked Questions"
          description="Find answers before your next spa visit."
        />

        <div className="reveal space-y-3">

          {faqs.map((item) => (

            <details
              key={item.question}
              name="spa-faq"
              className="group rounded-xl border border-stone-200 bg-white"
            >

              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-medium sm:text-base">

                {item.question}

                <ChevronDown
                  size={20}
                  className="shrink-0 text-[#65745A] transition-transform duration-300 group-open:rotate-180"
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

      <section className="bg-[#35432C] px-5 py-16 text-center md:py-24">

        <div className="reveal">

          <Flower2
            size={45}
            className="mx-auto text-[#D8B77A]"
          />

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">

            Take A Break.

            <span className="block text-[#D8B77A]">
              You Deserve It.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-stone-200 sm:text-base">

            Leave the busy world behind for a while. Discover your
            own moment of relaxation with our spa and wellness services.

          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#D8B77A] px-6 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >

            <CalendarDays size={19} />

            Book Your Spa Experience

          </button>

        </div>

      </section>

      {/* ================ BOOKING POPUP ================ */}

      <dialog
        ref={dialogRef}
        aria-labelledby="spa-booking-title"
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

        <Flower2
          size={32}
          className="text-[#65745A]"
        />

        <h2
          id="spa-booking-title"
          className="mt-4 font-serif text-3xl"
        >

          Book Your Spa Session

        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Share your details to enquire about an appointment.
        </p>

        <div className="my-5 rounded-lg bg-[#E8EBE2] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-semibold text-[#35432C]">

            {selectedService?.name || "Spa Consultation"}

          </h3>

          {selectedService && (

            <p className="mt-1 text-sm">

              From ₹{selectedService.price.toLocaleString("en-IN")}

            </p>

          )}

        </div>

        <form
          onSubmit={handleBooking}
          className="space-y-4"
        >

          <div>

            <label
              htmlFor="spa-name"
              className="mb-2 block text-sm"
            >
              Full Name
            </label>

            <input
              id="spa-name"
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
              htmlFor="spa-phone"
              className="mb-2 block text-sm"
            >
              Mobile Number
            </label>

            <input
              id="spa-phone"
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
              htmlFor="spa-date"
              className="mb-2 block text-sm"
            >
              Preferred Date
            </label>

            <input
              id="spa-date"
              type="date"
              name="date"
              min={today}
              required
              className={inputClass}
            />

          </div>

          <div>

            <label
              htmlFor="spa-time"
              className="mb-2 block text-sm"
            >
              Preferred Time
            </label>

            <select
              id="spa-time"
              name="time"
              defaultValue=""
              required
              className={inputClass}
            >

              <option value="" disabled>
                Select preferred time
              </option>

              <option value="Morning">
                Morning
              </option>

              <option value="Afternoon">
                Afternoon
              </option>

              <option value="Evening">
                Evening
              </option>

            </select>

          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#35432C] py-4 text-sm font-semibold text-white transition-colors hover:bg-[#171513]"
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