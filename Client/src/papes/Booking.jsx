import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import {
  User,
  Phone,
  Clock,
  Scissors,
  Sparkles,
  CalendarDays,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Heart,
} from "lucide-react";

gsap.registerPlugin(useGSAP);

// Cloudinary image
const bookingImage = import.meta.env.VITE_BOOKING_IMAGE;

// Salon WhatsApp number
const whatsappNumber =
  import.meta.env.VITE_SALON_WHATSAPP_NUMBER;

// Salon Services
const services = [
  "Hair Cutting & Styling",
  "Hair Coloring",
  "Skin & Facial",
  "Makeup & Bridal",
  "Spa & Wellness",
  "Manicure & Pedicure",
];

const features = [
  {
    icon: Scissors,
    title: "Professional Experts",
    text: "Experienced professionals who understand your style.",
  },
  {
    icon: Sparkles,
    title: "Quality Products",
    text: "Carefully selected products for your beauty needs.",
  },
  {
    icon: Heart,
    title: "Personalised Care",
    text: "Every service is tailored to your preferences.",
  },
  {
    icon: CalendarDays,
    title: "Easy Booking",
    text: "Choose your services and request an appointment.",
  },
];

const initialForm = {
  fullName: "",
  mobile: "",
  services: [],
  preferredTime: "",
};

export default function Booking() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const pageRef = useRef(null);

  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  // GSAP Entrance Animation
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(".booking-heading", {
            y: 35,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
          });

          gsap.from(".booking-left", {
            x: -30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          });

          gsap.from(".booking-right", {
            x: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
          });

          gsap.from(".booking-field", {
            y: 20,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
          });

          gsap.from(".booking-feature", {
            y: 20,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: "power2.out",
          });
        }
      );

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  }

  // Select multiple services
  function handleService(service) {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));

    setError("");
  }

  // Submit booking request
  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (form.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (form.services.length === 0) {
      setError("Please select at least one service.");
      return;
    }

    if (!form.preferredTime) {
      setError("Please select your preferred appointment time.");
      return;
    }

    if (!/^\d{8,15}$/.test(whatsappNumber || "")) {
      setError("Booking is currently unavailable. Please contact the salon.");
      return;
    }

    const message = [
      "Hello Deluxe Salon,",
      "",
      "I would like to request an appointment.",
      "",
      `Full Name: ${form.fullName.trim()}`,
      `Mobile Number: +91 ${form.mobile}`,
      `Services: ${form.services.join(", ")}`,
      `Preferred Appointment Time: ${form.preferredTime}`,
      "",
      "Please confirm my appointment availability.",
    ].join("\n");

    const url =
      `https://wa.me/${whatsappNumber}` +
      `?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const inputStyle =
    "w-full rounded-xl border border-[#e5ddd0] bg-[#fcfaf7] " +
    "py-3.5 pl-12 pr-4 text-sm text-[#201c19] outline-none " +
    "transition-all duration-300 placeholder:text-gray-400 " +
    "focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20";

  return (
    <main
      ref={pageRef}
      className="min-h-screen overflow-x-clip bg-[#f8f5ef] text-[#201c19]"
    >
      {/* Hero Section */}

      <section className="px-4 pb-10 pt-12 text-center sm:px-6 md:pt-16">

        {/* Breadcrumb */}

        <div className="booking-heading mb-7 flex items-center justify-center gap-2 text-sm text-gray-500">
          <Link
            to="/"
            className="transition-colors hover:text-[#946c3e]"
          >
            Home
          </Link>

          <ChevronRight size={15} />

          <span className="text-[#946c3e]">
            Booking
          </span>
        </div>

        <div className="booking-heading flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#c9a96e]" />

          <span className="text-xs font-semibold uppercase tracking-[3px] text-[#946c3e]">
            Your Beauty, Your Time
          </span>

          <span className="h-px w-8 bg-[#c9a96e]" />
        </div>

        <h1 className="booking-heading mt-5 font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
          Book Your{" "}
          <span className="italic text-[#946c3e]">
            Appointment
          </span>
        </h1>

        <p className="booking-heading mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
          Take a little time for yourself. Choose your favourite
          services and enjoy a personalised beauty experience
          at Deluxe Salon.
        </p>
      </section>

      {/* Booking Section */}

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

          {/* Left Side */}

          <div className="booking-left overflow-hidden rounded-3xl bg-[#201c19] text-white lg:flex lg:flex-col lg:self-stretch lg:contain-[size]">

            {/* Salon Image */}

            {bookingImage && (
              <div className="group relative overflow-hidden lg:min-h-0 lg:flex-1">
                <img
                  src={bookingImage}
                  alt="Deluxe Salon interior"
                  className="h-64 w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105 sm:h-80 lg:absolute lg:inset-0 lg:h-full"
                />

                <div className="absolute inset-0 bg-linear-to-t from-[#201c19] via-transparent to-transparent" />

                <span className="absolute bottom-5 left-6 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs tracking-wider text-white backdrop-blur-md">
                  THE DELUXE EXPERIENCE
                </span>
              </div>
            )}

            {/* Salon Information */}

            <div className="p-6 sm:p-9 lg:overflow-y-auto">
              <span className="text-xs uppercase tracking-[3px] text-[#c9a96e]">
                Hair • Beauty • Wellness
              </span>

              <h2 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">
                Your beauty journey{" "}
                <span className="italic text-[#c9a96e]">
                  starts here.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-300">
                From a fresh haircut to relaxing wellness
                treatments, we are here to make every visit
                feel special.
              </p>

              <div className="my-7 h-px bg-white/15" />

              {/* Features */}

              <div className="space-y-6">
                {features.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="booking-feature flex items-start gap-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#c9a96e]/30 bg-[#c9a96e]/10 text-[#c9a96e]">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="text-sm font-medium">
                          {item.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-gray-400">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/gallery"
                className="mt-8 inline-flex items-center gap-2 text-sm text-[#c9a96e] transition-colors hover:text-white"
              >
                Explore Our Salon
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right Side Booking Form */}

          <div className="booking-right rounded-3xl border border-[#e8dfd0] bg-white p-5 shadow-[0_15px_60px_rgba(70,50,20,0.06)] sm:p-8 lg:p-10">

            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#f8f5ef] text-[#946c3e]">
                <CalendarDays size={26} />
              </div>

              <div>
                <h2 className="font-serif text-2xl sm:text-3xl">
                  Appointment Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Fill in your details to get started.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Full Name */}

              <div className="booking-field">
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium"
                >
                  Full Name
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <User
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#946c3e]"
                  />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={80}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Mobile Number */}

              <div className="booking-field">
                <label
                  htmlFor="mobile"
                  className="mb-2 block text-sm font-medium"
                >
                  Mobile Number
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <div className="absolute left-4 top-1/2 flex -translate-y-1/2 items-center gap-2 text-[#946c3e]">
                    <Phone size={18} />

                    <span className="border-r border-[#e5ddd0] pr-3 text-sm">
                      +91
                    </span>
                  </div>

                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    value={form.mobile}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        mobile: e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 10),
                      }));

                      setError("");
                    }}
                    placeholder="Enter mobile number"
                    required
                    className="w-full rounded-xl border border-[#e5ddd0] bg-[#fcfaf7] py-3.5 pl-24 pr-4 text-sm outline-none transition-all duration-300 focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20"
                  />
                </div>
              </div>

              {/* Select Services */}

              <fieldset className="booking-field">
                <legend className="mb-2 text-sm font-medium">
                  Select Services
                  <span className="ml-1 text-red-500">*</span>
                </legend>

                <p className="mb-3 text-xs text-gray-500">
                  You can choose more than one service.
                </p>

                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((service) => {
                    const selected =
                      form.services.includes(service);

                    return (
                      <label
                        key={service}
                        className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border p-3 transition-all duration-300 focus-within:ring-2 focus-within:ring-[#c9a96e] ${
                          selected
                            ? "border-[#c9a96e] bg-[#f8f1e5] text-[#946c3e]"
                            : "border-[#e5ddd0] bg-[#fcfaf7] hover:border-[#c9a96e]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="services"
                          value={service}
                          checked={selected}
                          onChange={() =>
                            handleService(service)
                          }
                          className="sr-only"
                        />

                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                            selected
                              ? "border-[#946c3e] bg-[#946c3e] text-white"
                              : "border-[#d4c7b4] bg-white"
                          }`}
                        >
                          {selected && (
                            <CheckCircle size={15} />
                          )}
                        </span>

                        <span className="text-xs font-medium sm:text-sm">
                          {service}
                        </span>
                      </label>
                    );
                  })}
                </div>

                {form.services.length > 0 && (
                  <p className="mt-3 text-xs font-medium text-[#946c3e]">
                    {form.services.length}{" "}
                    {form.services.length === 1
                      ? "service"
                      : "services"}{" "}
                    selected
                  </p>
                )}
              </fieldset>

              {/* Preferred Appointment Time */}

              <div className="booking-field">
                <label
                  htmlFor="preferredTime"
                  className="mb-2 block text-sm font-medium"
                >
                  Preferred Appointment Time
                  <span className="ml-1 text-red-500">*</span>
                </label>

                <div className="relative">
                  <Clock
                    size={19}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#946c3e]"
                  />

                  <input
                    type="time"
                    id="preferredTime"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>
              </div>

              {/* Error Message */}

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* Submit Button */}

              <div className="booking-field">
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#946c3e] px-5 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#79552f] hover:shadow-lg active:scale-[0.98] sm:text-base"
                >
                  Request Appointment

                  <ArrowRight
                    size={19}
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </button>

                <p className="mt-3 text-center text-xs leading-5 text-gray-500">
                  Your details will be prepared in WhatsApp.
                  Send the message to request your appointment.
                </p>
              </div>

              {/* Information */}

              <div className="flex items-start justify-center gap-2 border-t border-[#e8dfd0] pt-5">
                <ShieldCheck
                  size={18}
                  className="shrink-0 text-[#946c3e]"
                />

                <p className="text-xs leading-5 text-gray-500">
                  Your appointment is subject to salon confirmation.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Section */}

      <section className="border-t border-[#e8dfd0] px-4 py-10 text-center sm:py-12">
        <span className="text-xs uppercase tracking-[3px] text-[#946c3e]">
          We are here for you
        </span>

        <h2 className="mt-3 font-serif text-3xl sm:text-4xl">
          Need help with your{" "}
          <span className="italic text-[#946c3e]">
            booking?
          </span>
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-600">
          Explore our services or get in touch with our salon
          team to find the right treatment for you.
        </p>

        <Link
          to="/services/hair"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#946c3e] px-7 py-3 text-sm font-medium text-[#946c3e] transition-all duration-300 hover:bg-[#946c3e] hover:text-white"
        >
          Explore Services
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}