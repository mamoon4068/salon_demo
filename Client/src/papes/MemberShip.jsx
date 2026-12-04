import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  Crown,
  Gem,
  Star,
  Check,
  Gift,
  CalendarDays,
  Sparkles,
  ArrowRight,
  ChevronDown,
  X,
} from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Silver",
    price: "999",
    icon: Star,
    description: "A little luxury for your everyday beauty.",
    features: [
      "10% off on salon services",
      "Birthday special offer",
      "Exclusive member discounts",
      "Valid for 12 months",
    ],
  },
  {
    name: "Gold",
    price: "2,499",
    icon: Crown,
    popular: true,
    description: "More care, more savings, more confidence.",
    features: [
      "20% off on salon services",
      "Complimentary hair spa",
      "Priority appointment booking",
      "Birthday special offer",
      "Exclusive member offers",
      "Valid for 12 months",
    ],
  },
  {
    name: "Platinum",
    price: "4,999",
    icon: Gem,
    description: "The ultimate luxury salon experience.",
    features: [
      "30% off on salon services",
      "2 complimentary hair spas",
      "Complimentary facial",
      "Priority appointment booking",
      "Exclusive VIP offers",
      "Valid for 12 months",
    ],
  },
];

const benefits = [
  {
    icon: Crown,
    title: "Exclusive Privileges",
    description: "Enjoy special benefits reserved for our members.",
  },
  {
    icon: Gift,
    title: "Special Rewards",
    description: "Celebrate your special days with exciting rewards.",
  },
  {
    icon: CalendarDays,
    title: "Priority Booking",
    description: "Get priority appointments with eligible plans.",
  },
  {
    icon: Sparkles,
    title: "Premium Care",
    description: "Experience professional beauty and grooming services.",
  },
];

const faqs = [
  {
    question: "How long is my membership valid?",
    answer: "All membership plans are valid for 12 months from activation.",
  },
  {
    question: "Can both men and women join?",
    answer: "Yes, our membership plans are available for both men and women.",
  },
  {
    question: "Can I upgrade my membership?",
    answer: "Yes, contact our salon team to check upgrade options.",
  },
  {
    question: "How can I purchase a membership?",
    answer: "Select your preferred membership and contact our salon team to complete your purchase.",
  },
  {
    question: "Can I share my membership with someone?",
    answer: "Memberships are intended for individual use unless stated otherwise.",
  },
];

export default function Membership() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const pageRef = useRef(null);
  const dialogRef = useRef(null);

  const [activeFaq, setActiveFaq] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [message, setMessage] = useState("");

  const heroImage = import.meta.env.VITE_MEMBERSHIP_HERO;
  const heroVideo = import.meta.env.VITE_MEMBERSHIP_VIDEO_HERO;
  const ctaImage = import.meta.env.VITE_MEMBERSHIP_IMAGE_LAST;
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  // GSAP animations
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".hero-content > *", {
          y: 35,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        });

        gsap.utils.toArray(".reveal").forEach((section) => {
          gsap.from(section, {
            y: 40,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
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

  // Membership card hover
  function cardHover(e, y) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    gsap.to(e.currentTarget, {
      y,
      duration: 0.3,
      overwrite: "auto",
      ease: "power2.out",
    });
  }

  // Open membership form
  function openMembership(plan) {
    setSelectedPlan(plan);
    setMessage("");
    dialogRef.current.showModal();
  }

  // Send membership enquiry
  function handleSubmit(e) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const name = form.get("name");
    const phone = form.get("phone");

    if (!whatsappNumber) {
      setMessage("WhatsApp number is not configured yet.");
      return;
    }

    const text = `Hello Delux Salon,

I am interested in your membership.

Name: ${name}
Phone: ${phone}
Membership: ${selectedPlan.name}
Price: Rs. ${selectedPlan.price}

Please share more details.`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputClass =
    "w-full rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-[#B89151]";

  return (
    <main
      ref={pageRef}
      className="overflow-hidden bg-[#F8F5EF] text-[#171513]"
    >
      {/* ================= HERO SECTION ================= */}

      <section className={`relative flex min-h-130 items-center bg-[#171513] md:min-h-150${heroVideo ? " [clip-path:inset(0)]" : ""}`}>

        {heroVideo ? (
          <video
            src={heroVideo}
            poster={heroImage}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center"
          />
        ) : heroImage && (
          <img
            src={heroImage}
            alt="Delux Salon luxury beauty experience"
            className="absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
        )}

        <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/65 to-black/20" />

        <div className="hero-content relative mx-auto w-full max-w-7xl px-6 py-20 lg:px-12">

          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D8B77A]/50 px-4 py-2 text-xs tracking-widest text-[#D8B77A]">
            <Crown size={16} />
            THE DELUX MEMBERSHIP CLUB
          </span>

          <h1 className="max-w-2xl font-serif text-5xl leading-tight text-white md:text-7xl">
            Beauty Beyond
            <span className="block text-[#D8B77A]">
              Ordinary.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-stone-300 md:text-base">
            Make self-care a part of your lifestyle. Enjoy exclusive
            salon benefits, special savings and premium experiences
            with our membership plans.
          </p>

          <a
            href="#membership-plans"
            className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#D8B77A] px-7 py-4 text-sm font-semibold text-[#171513] transition hover:bg-white"
          >
            Explore Memberships
            <ArrowRight size={18} />
          </a>

          <p className="mt-5 text-xs tracking-wide text-stone-300">
            For Him & Her • Exclusive Benefits • Premium Care
          </p>

        </div>
      </section>

      {/* ================= MEMBERSHIP PLANS ================= */}

      <section
        id="membership-plans"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:py-24 lg:px-12"
      >
        <div className="reveal mb-14 text-center">

          <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
            FIND YOUR PERFECT PLAN
          </span>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Choose Your Beauty Privilege
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-stone-600 md:text-base">
            From everyday grooming to premium beauty treatments,
            find a membership that fits your lifestyle.
          </p>

        </div>

        <div className="reveal grid items-stretch gap-8 md:grid-cols-3">

          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                onMouseEnter={(e) => cardHover(e, -8)}
                onMouseLeave={(e) => cardHover(e, 0)}
                className={`relative flex flex-col rounded-2xl border p-7 shadow-sm lg:p-9 ${
                  plan.popular
                    ? "border-[#D8B77A] bg-[#171513] text-white shadow-xl"
                    : "border-[#D8B77A]/40 bg-white"
                }`}
              >

                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#D8B77A] px-5 py-2 text-xs font-bold tracking-wider text-black">
                    MOST POPULAR
                  </span>
                )}

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#D8B77A]/15 text-[#B89151]">
                  <Icon size={28} />
                </div>

                <h3 className="font-serif text-3xl">
                  {plan.name}
                </h3>

                <p
                  className={`mt-3 min-h-12 text-sm leading-6 ${
                    plan.popular ? "text-stone-300" : "text-stone-500"
                  }`}
                >
                  {plan.description}
                </p>

                <div className="mt-6">
                  <span className="font-serif text-4xl font-bold">
                    ₹{plan.price}
                  </span>

                  <span className="ml-2 text-xs opacity-70">
                    / year
                  </span>
                </div>

                <div className="my-7 h-px bg-[#D8B77A]/30" />

                <ul className="mb-8 flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6"
                    >
                      <Check
                        size={19}
                        className="mt-0.5 shrink-0 text-[#B89151]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => openMembership(plan)}
                  className={`flex w-full items-center justify-center gap-3 rounded-lg py-4 text-sm font-semibold transition-colors duration-300 ${
                    plan.popular
                      ? "bg-[#D8B77A] text-black hover:bg-white"
                      : "border border-[#B89151] text-[#94703D] hover:bg-[#171513] hover:text-white"
                  }`}
                >
                  Join Membership
                  <ArrowRight size={17} />
                </button>

              </div>
            );
          })}

        </div>

        <p className="mt-8 text-center text-xs text-stone-500">
          Membership benefits are subject to salon terms and conditions.
        </p>
      </section>

      {/* ================= MEMBERSHIP BENEFITS ================= */}

      <section className="bg-white px-5 py-16 md:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="reveal mb-12 text-center">
            <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
              MORE THAN JUST A MEMBERSHIP
            </span>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Why Become a Member?
            </h2>

            <p className="mt-4 text-sm text-stone-600 md:text-base">
              Because looking good and feeling good should come naturally.
            </p>
          </div>

          <div className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group rounded-2xl border border-stone-200 bg-[#F8F5EF] p-7 text-center transition-all duration-300 hover:border-[#B89151] hover:shadow-lg"
                >
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#D8B77A]/20 text-[#94703D] transition-colors group-hover:bg-[#171513] group-hover:text-[#D8B77A]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mb-3 text-lg font-semibold">
                    {benefit.title}
                  </h3>

                  <p className="text-sm leading-6 text-stone-600">
                    {benefit.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}

      <section className="mx-auto max-w-3xl px-5 py-16 md:py-24">

        <div className="reveal mb-10 text-center">

          <span className="text-xs font-semibold tracking-[3px] text-[#94703D]">
            WE ARE HERE TO HELP
          </span>

          <h2 className="mt-4 font-serif text-4xl md:text-5xl">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="reveal space-y-3">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-stone-200 bg-white"
            >

              <button
                type="button"
                aria-expanded={activeFaq === index}
                aria-controls={`faq-${index}`}
                onClick={() =>
                  setActiveFaq(activeFaq === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-medium md:text-base"
              >
                {faq.question}

                <ChevronDown
                  size={20}
                  className={`shrink-0 text-[#94703D] transition-transform duration-300 ${
                    activeFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                id={`faq-${index}`}
                inert={activeFaq !== index}
                className={`grid transition-all duration-300 ${
                  activeFaq === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-7 text-stone-600">
                    {faq.answer}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section
        className="bg-[#171513] bg-fixed bg-cover bg-center px-6 py-16 text-center md:py-20"
        style={{
          backgroundImage: ctaImage
            ? `linear-gradient(rgb(23 21 19 / 80%), rgb(23 21 19 / 80%)), url(${JSON.stringify(ctaImage)})`
            : undefined,
        }}
      >

        <div className="reveal">

          <Crown
            size={42}
            className="mx-auto mb-5 text-[#D8B77A]"
          />

          <h2 className="font-serif text-4xl text-white md:text-5xl">
            Invest in Yourself.
            <span className="mt-2 block text-[#D8B77A]">
              You Deserve It.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white md:text-base">
            Join the Delux Salon membership club and make every visit
            a little more special.
          </p>

          <a
            href="#membership-plans"
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#D8B77A] px-8 py-4 text-sm font-semibold text-black transition hover:bg-white"
          >
            Become a Member
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* ================= MEMBERSHIP POPUP ================= */}

      <dialog
        ref={dialogRef}
        aria-labelledby="membership-dialog-title"
        className="fixed inset-0 m-auto max-h-[90vh] w-[92%] max-w-md overflow-y-auto rounded-2xl bg-white p-7 shadow-2xl backdrop:bg-black/70"
      >

        <button
          type="button"
          aria-label="Close membership form"
          onClick={() => dialogRef.current.close()}
          className="absolute right-4 top-4 rounded-full bg-stone-100 p-2 hover:bg-stone-200"
        >
          <X size={20} />
        </button>

        <Crown size={32} className="mb-4 text-[#B89151]" />

        <h2
          id="membership-dialog-title"
          className="font-serif text-3xl"
        >
          Join {selectedPlan?.name} Membership
        </h2>

        <p className="mt-2 text-sm text-stone-500">
          Enter your details to get started.
        </p>

        <div className="my-5 rounded-lg bg-[#F8F5EF] p-4">
          <span className="text-sm">Selected Membership</span>

          <h3 className="mt-1 text-2xl font-semibold text-[#94703D]">
            ₹{selectedPlan?.price}
            <span className="ml-2 text-sm font-normal">/ year</span>
          </h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label htmlFor="member-name" className="mb-2 block text-sm">
              Full Name
            </label>
            <input
              id="member-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              className={inputClass}
              autoComplete="name"
              required
            />
          </div>

          <div>
            <label htmlFor="member-phone" className="mb-2 block text-sm">
              Mobile Number
            </label>
            <input
              id="member-phone"
              name="phone"
              type="tel"
              placeholder="Enter mobile number"
              className={inputClass}
              autoComplete="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#171513] py-4 text-sm font-semibold text-white transition hover:bg-[#94703D]"
          >
            Continue on WhatsApp
          </button>

          {message && (
            <p role="status" className="text-sm text-red-600">
              {message}
            </p>
          )}

        </form>

      </dialog>
    </main>
  );
}