import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Droplets,
  Flower2,
  Leaf,
  Sun,
  Clock,
  ShieldCheck,
  Users,
  Heart,
  ChevronDown,
  CheckCircle,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Facial services data
const services = [
  {
    id: 1,
    name: "Gold Facial",
    category: "Premium",
    price: 1499,
    time: "60 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_1,
    description: "A luxurious facial for a refreshed and radiant look.",
  },
  {
    id: 2,
    name: "Hydrating Facial",
    category: "Facial",
    price: 999,
    time: "45 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_2,
    description: "Moisturizing care for dry and dull-looking skin.",
  },
  {
    id: 3,
    name: "Deep Clean-Up",
    category: "Clean-Up",
    price: 599,
    time: "30 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_3,
    description: "Gentle cleansing for fresh and clean-looking skin.",
  },
  {
    id: 4,
    name: "Fruit Facial",
    category: "Facial",
    price: 799,
    time: "45 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_4,
    description: "A refreshing facial with fruit-based skincare products.",
  },
  {
    id: 5,
    name: "Diamond Facial",
    category: "Premium",
    price: 1999,
    time: "60 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_5,
    description: "Premium facial care for a smooth and polished appearance.",
  },
  {
    id: 6,
    name: "De-Tan Treatment",
    category: "Clean-Up",
    price: 699,
    time: "30 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_6,
    description: "Cosmetic skincare for dull and uneven-looking skin.",
  },
  {
    id: 7,
    name: "Vitamin C Facial",
    category: "Facial",
    price: 1299,
    time: "50 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_7,
    description: "Refreshing skincare for a brighter-looking complexion.",
  },
  {
    id: 8,
    name: "Men's Facial",
    category: "Men",
    price: 899,
    time: "45 min",
    image: import.meta.env.VITE_FACIAL_IMAGE_8,
    description: "Personalized cleansing and moisturizing care for men.",
  },
];

// Skin types
const skinTypes = [
  {
    name: "Dry Skin",
    icon: Droplets,
    description: "Gentle moisturizing and hydrating skincare.",
    suggestion: "Discuss a Hydrating Facial with our team.",
  },
  {
    name: "Oily Skin",
    icon: Sparkles,
    description: "Lightweight skincare and gentle cleansing.",
    suggestion: "Discuss a gentle Clean-Up with our team.",
  },
  {
    name: "Sensitive Skin",
    icon: Flower2,
    description: "Gentle care based on individual skin sensitivity.",
    suggestion: "Consult our team before selecting any treatment.",
  },
  {
    name: "Combination Skin",
    icon: Leaf,
    description: "Balanced care for dry and oily areas.",
    suggestion: "Explore personalized facial options.",
  },
];

// Facial process
const steps = [
  {
    number: "01",
    title: "Skin Consultation",
    description: "We understand your skin type and skincare preferences.",
  },
  {
    number: "02",
    title: "Gentle Cleansing",
    description: "Cleanse the skin using suitable skincare products.",
  },
  {
    number: "03",
    title: "Personalized Facial",
    description: "Enjoy a facial selected according to your skin's needs.",
  },
  {
    number: "04",
    title: "Finishing & Aftercare",
    description: "Finish with suitable moisturizing care and aftercare guidance.",
  },
];

// Why choose us
const features = [
  {
    icon: Users,
    title: "Skincare Professionals",
    description: "Personalized attention from our salon professionals.",
  },
  {
    icon: ShieldCheck,
    title: "Hygiene & Safety",
    description: "Clean equipment and a comfortable environment.",
  },
  {
    icon: Leaf,
    title: "Quality Products",
    description: "Skincare products selected for individual skin needs.",
  },
  {
    icon: Heart,
    title: "Relaxing Experience",
    description: "Take a little time away from your busy lifestyle.",
  },
];

// Frequently asked questions
const faqs = [
  {
    question: "Which facial is suitable for my skin?",
    answer:
      "It depends on your skin type, sensitivity and skincare needs. Our team can help you explore suitable options.",
  },
  {
    question: "Do you provide facial services for men?",
    answer:
      "Yes, our skin and facial services are available for both men and women.",
  },
  {
    question: "How long does a facial take?",
    answer:
      "Most of our facial services take approximately 30 to 60 minutes, depending on the selected treatment.",
  },
  {
    question: "Can I get a facial if I have sensitive skin?",
    answer:
      "Inform our team about your skin sensitivity and allergies before booking. Active skin conditions may require advice from a dermatologist.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Advance booking is recommended so that our team can arrange your preferred service.",
  },
];

// Common image component
function FacialImage({ src, alt, hero = false }) {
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
    <div className="flex h-full items-center justify-center bg-[#E9DFCE]">
      <Flower2 size={65} className="text-[#94703D]" />
    </div>
  );
}

// Main page
export default function SkinFacial() {
  const pageRef = useRef(null);
  const cardsRef = useRef(null);
  const dialogRef = useRef(null);

  const [category, setCategory] = useState("All");
  const [selectedSkin, setSelectedSkin] = useState("");
  const [selectedService, setSelectedService] = useState(null);
  const [error, setError] = useState("");

  const heroImage = import.meta.env.VITE_FACIAL_HERO;
  const processImage = import.meta.env.VITE_FACIAL_PROCESS;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // Filter facial services
  const filteredServices =
    category === "All"
      ? services
      : services.filter((item) => item.category === category);

  // GSAP page animations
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

  // Category change animation
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          ".facial-card",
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
    const skin = form.get("skin");

    if (!whatsappNumber || !/^\d{10,15}$/.test(whatsappNumber)) {
      setError("Please configure a valid WhatsApp number.");
      return;
    }

    const message = `Hello Delux Salon,

I would like to book a skin and facial appointment.

Name: ${name}
Mobile: ${phone}
Service: ${selectedService?.name || "Skin Consultation"}
Skin Type: ${skin}

Please share your appointment availability.`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  // Common Tailwind CSS classes
  const container = "mx-auto max-w-7xl px-4 sm:px-8 lg:px-12";

  const heading = "font-serif text-3xl sm:text-4xl lg:text-5xl";

  const badge =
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

      {/* ================= HERO SECTION ================= */}

      <section
        className={`${container} grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20`}
      >

        <div className="hero-content">

          <span className="inline-flex items-center gap-2 rounded-full border border-[#D8B77A] px-4 py-2 text-xs font-medium tracking-wider text-[#94703D]">
            <Flower2 size={17} className="shrink-0" />
            DELUX SALON — SKIN & BEAUTY STUDIO
          </span>

          <h1 className="mt-6 font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">
            Healthy Skin.

            <span className="block text-[#94703D]">
              Natural Glow.
            </span>
          </h1>

          <p className="mt-5 text-lg font-medium text-[#94703D] sm:text-xl">
            Let Your Skin Feel Beautiful.
          </p>

          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600 sm:text-base">
            Give your skin a little extra love. Discover personalized
            facial treatments, gentle skincare and relaxing beauty
            experiences designed around you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            <a
              href="#facial-services"
              className={primaryBtn}
            >
              Explore Treatments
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

          <div className="mt-8 flex flex-wrap gap-4 text-xs text-stone-600 sm:text-sm">

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              For Men & Women
            </span>

            <span className="flex items-center gap-2">
              <CheckCircle size={17} className="text-[#94703D]" />
              Personalized Care
            </span>

          </div>

        </div>

        {/* Hero image */}

        <div className="hero-image relative">

          <div className="group aspect-[5/4] max-h-[620px] overflow-hidden rounded-2xl lg:aspect-[4/5]">

            <FacialImage
              src={heroImage}
              alt="Relaxing facial treatment at Delux Salon"
              hero
            />

          </div>

          <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-[#171513]/90 p-4 text-white sm:right-auto sm:p-5">

            <p className="flex items-center gap-2 text-xs text-[#D8B77A]">
              <Sparkles size={17} />
              YOUR MOMENT OF SELF-CARE
            </p>

            <h3 className="mt-2 font-serif text-xl sm:text-2xl">
              Relax. Refresh. Rejuvenate.
            </h3>

          </div>

        </div>

      </section>

      {/* ================= FACIAL SERVICES ================= */}

      <section
        id="facial-services"
        className="scroll-mt-24 bg-white py-14 md:py-20"
      >

        <div className={container}>

          <div className="reveal text-center">

            <span className={badge}>
              CARE FOR EVERY SKIN TYPE
            </span>

            <h2 className={`${heading} mt-4`}>
              Discover Our Facial Treatments
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
              From everyday skin clean-ups to premium facial
              experiences, discover the care your skin deserves.
            </p>

          </div>

          {/* Service filter */}

          <div className="my-9 flex flex-wrap justify-center gap-3">

            {["All", "Facial", "Clean-Up", "Premium", "Men"].map(
              (item) => (

                <button
                  key={item}
                  type="button"
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-5 py-3 text-sm font-medium transition-colors ${
                    category === item
                      ? "border-[#171513] bg-[#171513] text-white"
                      : "border-stone-300 text-stone-600 hover:border-[#94703D] hover:text-[#94703D]"
                  }`}
                >
                  {item === "All" ? "All Treatments" : item}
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
                className="facial-card group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#F8F5EF] transition-shadow duration-300 hover:shadow-xl"
              >

                <div className="relative aspect-[4/3] overflow-hidden">

                  <FacialImage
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
            Prices may vary depending on your selected treatment
            and product requirements.
          </p>

        </div>

      </section>

      {/* ================= SKIN TYPE SECTION ================= */}

      <section className={`${container} py-14 md:py-20`}>

        <div className="reveal mb-10 text-center">

          <span className={badge}>
            UNDERSTAND YOUR SKIN
          </span>

          <h2 className={`${heading} mt-4`}>
            Care That Understands Your Skin
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 sm:text-base">
            Every skin type is different. Select your skin type to
            explore personalized care options.
          </p>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {skinTypes.map((item) => {
            const Icon = item.icon;
            const active = selectedSkin === item.name;

            return (
              <button
                type="button"
                key={item.name}
                aria-pressed={active}
                onClick={() => setSelectedSkin(item.name)}
                className={`reveal group relative rounded-2xl border p-6 text-center transition-colors duration-300 ${
                  active
                    ? "border-[#D8B77A] bg-[#171513] text-white"
                    : "border-stone-200 bg-white hover:border-[#94703D]"
                }`}
              >

                {active && (
                  <CheckCircle
                    size={20}
                    className="absolute right-4 top-4 text-[#D8B77A]"
                  />
                )}

                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B77A]/20 text-[#94703D]">

                  <Icon size={30} />

                </div>

                <h3 className="font-serif text-2xl">
                  {item.name}
                </h3>

                <p
                  className={`mt-3 text-sm leading-6 ${
                    active ? "text-stone-300" : "text-stone-600"
                  }`}
                >
                  {item.description}
                </p>

              </button>
            );
          })}

        </div>

        {/* Selected skin type result */}

        <div
          aria-live="polite"
          className="mt-7 rounded-2xl border border-[#D8B77A]/50 bg-white p-6 sm:p-8"
        >

          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">

            <div>

              <p className="text-xs font-semibold tracking-wider text-[#94703D]">
                PERSONALIZED SKINCARE
              </p>

              <h3 className="mt-2 font-serif text-2xl">

                {selectedSkin || "Not Sure About Your Skin Type?"}

              </h3>

              <p className="mt-2 text-sm leading-6 text-stone-600">

                {skinTypes.find(
                  (item) => item.name === selectedSkin
                )?.suggestion ||
                  "Our salon team can help you explore suitable skincare options."}

              </p>

            </div>

            <button
              type="button"
              onClick={() => openBooking()}
              className={`${primaryBtn} shrink-0`}
            >
              Book Consultation
              <ArrowRight size={18} />
            </button>

          </div>

        </div>

      </section>

      {/* ================= FACIAL PROCESS ================= */}

      <section className="bg-white py-14 md:py-20">

        <div
          className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
        >

          <div className="reveal group aspect-[4/5] max-h-[600px] overflow-hidden rounded-2xl">

            <FacialImage
              src={processImage}
              alt="Professional facial skincare session"
            />

          </div>

          <div className="reveal">

            <span className={badge}>
              YOUR SELF-CARE JOURNEY
            </span>

            <h2 className={`${heading} mt-4 leading-tight`}>

              Beautiful Skin.

              <span className="block text-[#94703D]">
                Thoughtful Care.
              </span>

            </h2>

            <p className="mt-5 text-sm leading-7 text-stone-600 sm:text-base">
              We focus on making your skincare experience comfortable,
              personalized and relaxing, from consultation to the
              final finishing touch.
            </p>

            <div className="mt-8 space-y-6">

              {steps.map((item) => (

                <div
                  key={item.number}
                  className="group flex items-start gap-4 sm:gap-5"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8B77A] bg-[#F8F5EF] font-serif text-lg text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-white sm:h-14 sm:w-14">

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

      <section className={`${container} py-14 md:py-20`}>

        <div className="reveal mb-10 text-center">

          <span className={badge}>
            THE DELUX EXPERIENCE
          </span>

          <h2 className={`${heading} mt-4`}>
            More Than Just A Facial
          </h2>

          <p className="mt-4 text-sm text-stone-600 sm:text-base">
            A little relaxation, personalized care and time for yourself.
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

      </section>

      {/* ================= SKINCARE TIPS ================= */}

      <section className="bg-white py-14 md:py-20">

        <div className={container}>

          <div className="reveal text-center">

            <span className={badge}>
              LITTLE HABITS. BEAUTIFUL CARE.
            </span>

            <h2 className={`${heading} mt-4`}>
              Everyday Skincare Habits
            </h2>

          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">

            {[
              {
                icon: Droplets,
                title: "Stay Hydrated",
                text: "Drink enough water and use a suitable moisturizer.",
              },
              {
                icon: Sun,
                title: "Sun Protection",
                text: "Use broad-spectrum sunscreen with SPF 30 or higher.",
              },
              {
                icon: Heart,
                title: "Gentle Skincare",
                text: "Choose gentle products that suit your skin.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="reveal rounded-2xl bg-[#F8F5EF] p-6 text-center"
                >

                  <Icon
                    size={32}
                    className="mx-auto mb-4 text-[#94703D]"
                  />

                  <h3 className="font-serif text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-stone-600">
                    {item.text}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* ================= FAQ SECTION ================= */}

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-8 md:py-20">

        <div className="reveal mb-10 text-center">

          <span className={badge}>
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
              name="skin-faq"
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

      {/* ================= BOOKING CTA ================= */}

      <section className="bg-[#171513] px-5 py-16 text-center md:py-24">

        <div className="reveal">

          <Flower2
            size={42}
            className="mx-auto text-[#D8B77A]"
          />

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">

            Give Your Skin The

            <span className="block text-[#D8B77A]">
              Care It Deserves.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-stone-300 sm:text-base">
            Take a moment for yourself. Enjoy personalized facial
            care and a relaxing salon experience with Delux Salon.
          </p>

          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-lg bg-[#D8B77A] px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white"
          >
            Book Your Facial
            <ArrowRight size={18} />
          </button>

        </div>

      </section>

      {/* ================= BOOKING POPUP ================= */}

      <dialog
        ref={dialogRef}
        aria-labelledby="facial-booking-title"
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

        <Flower2 size={32} className="text-[#94703D]" />

        <h2
          id="facial-booking-title"
          className="mt-4 font-serif text-3xl"
        >
          Book Appointment
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Start your personalized skincare experience.
        </p>

        <div className="my-5 rounded-lg bg-[#F8F5EF] p-4">

          <p className="text-xs text-stone-500">
            Selected Service
          </p>

          <h3 className="mt-1 font-semibold text-[#94703D]">

            {selectedService?.name || "Skin Consultation"}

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
              htmlFor="facial-name"
              className="mb-2 block text-sm"
            >
              Full Name
            </label>

            <input
              id="facial-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              autoComplete="name"
              className={inputClass}
              required
            />

          </div>

          <div>

            <label
              htmlFor="facial-phone"
              className="mb-2 block text-sm"
            >
              Mobile Number
            </label>

            <input
              id="facial-phone"
              type="tel"
              name="phone"
              placeholder="Enter mobile number"
              autoComplete="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              className={inputClass}
              required
            />

          </div>

          <div>

            <label
              htmlFor="facial-skin"
              className="mb-2 block text-sm"
            >
              Skin Type
            </label>

            <select
              id="facial-skin"
              name="skin"
              value={selectedSkin}
              onChange={(e) => setSelectedSkin(e.target.value)}
              className={inputClass}
            >

              <option value="">Not Sure</option>

              {skinTypes.map((item) => (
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