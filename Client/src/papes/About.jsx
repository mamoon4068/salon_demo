
import { useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  ArrowUpRight,
  ArrowRight,
  Scissors,
  Sparkles,
  Heart,
  ShieldCheck,
  Users,
  Target,
  Eye,
  Clock,
  Gem,
  CircleCheck,
  Plus,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Replace demo images with your Cloudinary URLs
const images = {
  hero:
    import.meta.env.VITE_ABOUT_HERO ||
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&auto=format&fit=crop&q=80",

  story:
    import.meta.env.VITE_ABOUT_STORY ||
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900&auto=format&fit=crop&q=80",

  hair:
    import.meta.env.VITE_ABOUT_HAIR ||
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=700&auto=format&fit=crop&q=80",

  makeup:
    import.meta.env.VITE_ABOUT_MAKEUP ||
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&auto=format&fit=crop&q=80",

  grooming:
    import.meta.env.VITE_ABOUT_GROOMING ||
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=700&auto=format&fit=crop&q=80",
};

const features = [
  {
    icon: Scissors,
    title: "Professional Styling",
    description:
      "Haircuts and styling designed around your personality and everyday lifestyle.",
  },
  {
    icon: Gem,
    title: "Quality Products",
    description:
      "Thoughtfully selected products for your hair, skin and beauty needs.",
  },
  {
    icon: ShieldCheck,
    title: "Clean & Hygienic",
    description:
      "We believe cleanliness and hygiene are essential to a comfortable salon experience.",
  },
  {
    icon: Heart,
    title: "Personalised Care",
    description:
      "Every individual is different, and our approach to beauty reflects that.",
  },
  {
    icon: Clock,
    title: "Convenient Appointments",
    description:
      "Plan your salon visit around your schedule and enjoy time for yourself.",
  },
  {
    icon: Sparkles,
    title: "Modern Techniques",
    description:
      "A fresh approach to styling inspired by modern beauty and grooming trends.",
  },
];

const experts = [
  {
    title: "Hair Styling",
    subtitle: "Cut, Colour & Care",
    image: images.hair,
  },
  {
    title: "Makeup & Beauty",
    subtitle: "Enhance Your Natural Beauty",
    image: images.makeup,
  },
  {
    title: "Women's Grooming",
    subtitle: "Sharp, Refined & Confident",
    image: images.grooming,
  },
];

const faqs = [
  {
    question: "What services does Delux Salon offer?",
    answer:
      "Our salon focuses on hair styling, hair care, makeup, beauty and men's grooming. Explore our services page for more details.",
  },
  {
    question: "Can I book an appointment online?",
    answer:
      "Visit our appointment booking page to choose your preferred service and request an appointment.",
  },
  {
    question: "Is Delux Salon suitable for men and women?",
    answer:
      "Yes, our salon experience is designed around the styling, beauty and grooming needs of both men and women.",
  },
  {
    question: "Can I get help choosing the right hairstyle?",
    answer:
      "You can discuss your preferences, hair type and desired look with your stylist before choosing a service.",
  },
];

export default function About() {
  const pageRef = useRef(null);
  const { key: navigationKey } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [navigationKey]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const tl = gsap.timeline({
          defaults: {
            duration: 0.9,
            ease: "power3.out",
          },
        });

        // Hero animation
        tl.from(".hero-text", {
          y: 35,
          opacity: 0,
          stagger: 0.15,
        }).from(
          ".hero-image",
          {
            scale: 1.12,
            opacity: 0,
          },
          "-=0.7"
        );

        // Scroll reveal animation
        gsap.utils.toArray(".reveal").forEach((item) => {
          gsap.from(item, {
            y: 45,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",

            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              once: true,
            },
          });
        });

        // Cards stagger animation
        gsap.utils.toArray(".card-group").forEach((group) => {
          gsap.from(group.querySelectorAll(".animate-card"), {
            y: 35,
            opacity: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",

            scrollTrigger: {
              trigger: group,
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

  const container =
    "max-w-7xl mx-auto px-5 sm:px-8 lg:px-12";

  const label =
    "text-xs sm:text-sm uppercase tracking-[0.25em] font-semibold text-[#946c3e]";

  const heading =
    "font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-[#201c19]";

  const paragraph =
    "text-[#6b6259] text-sm sm:text-base leading-relaxed";

  const button =
    "inline-flex items-center justify-center gap-3 px-6 py-4 bg-[#201c19] text-white rounded-full text-sm font-medium transition-colors duration-300 hover:bg-[#946c3e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";

  return (
    <main
      ref={pageRef}
      className="bg-[#f8f5ef] text-[#201c19] overflow-x-clip"
    >
      {/* 01. Hero Section */}

      <section className="pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">
        <div
          className={`${container} grid lg:grid-cols-2 items-center gap-10 lg:gap-16`}
        >
          <div>
            <div className="hero-text inline-flex items-center gap-2 border border-[#d8c5ac] rounded-full px-4 py-2 mb-6">
              <Sparkles size={15} className="text-[#946c3e]" />

              <span className="text-[11px] sm:text-xs tracking-widest uppercase">
                The Delux Experience
              </span>
            </div>

            <h1 className="hero-text font-serif text-5xl sm:text-6xl xl:text-7xl leading-[1.1]">
              More than
              <br />
              just a salon.
              <br />

              <span className="italic text-[#946c3e]">
                It's about you.
              </span>
            </h1>

            <p className={`hero-text ${paragraph} mt-6 max-w-lg`}>
              At Delux Salon, we believe looking good begins
              with feeling good. Discover a space where
              personal style, beauty and thoughtful care
              come together.
            </p>

            <div className="hero-text flex flex-wrap items-center gap-4 mt-8">
              <Link to="/#services" className={button}>
                Explore Our Services
                <ArrowUpRight size={18} />
              </Link>

              <Link
                to="/booking"
                className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#946c3e] pb-1 hover:text-[#946c3e] transition-colors"
              >
                Get in Touch
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="hero-text flex flex-wrap gap-4 mt-8 text-xs text-[#6b6259]">
              {["Hair & Beauty", "Men & Women", "Personal Care"].map(
                (item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CircleCheck
                      size={15}
                      className="text-[#946c3e]"
                    />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-t-full rounded-b-2xl">
              <img
                src={images.hero}
                alt="Modern salon interior"
                fetchPriority="high"
                className="hero-image w-full h-100 sm:h-130 lg:h-147.5 object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-3 sm:-left-6 sm:bottom-8 bg-[#f8f5ef] shadow-lg rounded-xl p-4 sm:p-6 max-w-55">
              <Sparkles
                size={24}
                className="text-[#946c3e] mb-2"
              />

              <h3 className="font-serif text-xl">
                Your Style.
                <br />
                Your Confidence.
              </h3>

              <p className="text-xs text-[#6b6259] mt-2">
                Beauty that feels like you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Brand Highlights */}

      <section className="bg-[#201c19] text-[#f8f5ef]">
        <div
          className={`${container} grid grid-cols-2 lg:grid-cols-4 py-7 lg:py-8 gap-8 card-group`}
        >
          {[
            { icon: Scissors, title: "Personal Style" },
            { icon: Sparkles, title: "Premium Care" },
            { icon: Users, title: "Dedicated Team" },
            { icon: Heart, title: "Your Comfort" },
          ].map(({ icon: Icon, title }) => (
            <div
              key={title}
              className="animate-card flex flex-col items-center text-center gap-3"
            >
              <Icon
                size={32}
                strokeWidth={1.3}
                className="text-[#c6a779]"
              />

              <h3 className="font-serif text-lg sm:text-xl">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 03. Our Story */}

      <section className="py-10 lg:py-14">
        <div
          className={`${container} grid lg:grid-cols-2 items-center gap-10 lg:gap-16`}
        >
          <div className="reveal relative">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={images.story}
                alt="Professional salon styling space"
                loading="lazy"
                className="w-full h-87.5 sm:h-115 object-cover hover:scale-105 motion-reduce:hover:scale-100 transition-transform duration-700"
              />
            </div>

            <div className="absolute bottom-4 right-4 bg-[#f8f5ef] rounded-lg px-5 py-4 shadow-md">
              <p className="font-serif italic text-lg text-[#946c3e]">
                The art of feeling good.
              </p>
            </div>
          </div>

          <div className="reveal">
            <span className={label}>Our Story</span>

            <h2 className={`${heading} mt-4`}>
              Beauty begins with
              <span className="block italic text-[#946c3e]">
                confidence.
              </span>
            </h2>

            <p className={`${paragraph} mt-6`}>
              Delux Salon is built around a simple idea:
              everyone deserves to feel comfortable and
              confident in their own style.
            </p>

            <p className={`${paragraph} mt-4`}>
              Whether you are visiting for a fresh haircut,
              a new look, everyday grooming or a special
              occasion, our aim is to make your experience
              personal, relaxing and enjoyable.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-7">
              {[
                "Individual attention",
                "Comfortable environment",
                "Thoughtful styling",
                "Care for every customer",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm"
                >
                  <CircleCheck
                    size={18}
                    className="text-[#946c3e] shrink-0"
                  />
                  {item}
                </div>
              ))}
            </div>

            <Link
              to="/services/manicurepedicure"
              className={`${button} mt-8`}
            >
              Discover More
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* 04. Mission & Vision */}

      <section className="bg-[#eee5d8] py-10 lg:py-14">
        <div className={container}>
          <div className="reveal text-center mb-10">
            <span className={label}>What Drives Us</span>

            <h2 className={`${heading} mt-3`}>
              Beauty with a purpose.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 card-group">
            {[
              {
                icon: Target,
                title: "Our Mission",
                text: "To make professional beauty and grooming a comfortable, personalised experience that helps every customer express their own style with confidence.",
                number: "01",
              },
              {
                icon: Eye,
                title: "Our Vision",
                text: "To create a trusted salon destination where modern styling, thoughtful service and genuine customer care come together.",
                number: "02",
              },
            ].map(({ icon: Icon, title, text, number }) => (
              <article
                key={title}
                className="animate-card relative bg-[#f8f5ef] rounded-2xl p-7 sm:p-10 border border-[#e0d3c0] hover:shadow-lg transition-shadow duration-300"
              >
                <span className="absolute top-5 right-6 font-serif text-5xl text-[#d9cbb7]">
                  {number}
                </span>

                <div className="w-14 h-14 bg-[#e9dfd0] rounded-full flex items-center justify-center">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="text-[#946c3e]"
                  />
                </div>

                <h3 className="font-serif text-3xl mt-6">
                  {title}
                </h3>

                <p className={`${paragraph} mt-4`}>
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Why Choose Us */}

      <section className="py-10 lg:py-14">
        <div className={container}>
          <div className="reveal text-center max-w-2xl mx-auto mb-12">
            <span className={label}>
              The Delux Difference
            </span>

            <h2 className={`${heading} mt-3`}>
              Why choose Delux Salon?
            </h2>

            <p className={`${paragraph} mt-4`}>
              Because a great salon experience is about more
              than the final look. It's about how you feel
              from the moment you arrive.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 card-group">
            {features.map(
              ({ icon: Icon, title, description }) => (
                <article
                  key={title}
                  className="animate-card group border border-[#e2d7c7] bg-[#fcfaf6] rounded-2xl p-7 hover:bg-[#201c19] transition-colors duration-300"
                >
                  <div className="w-14 h-14 bg-[#e9dfd0] group-hover:bg-[#39312a] rounded-full flex items-center justify-center transition-colors">
                    <Icon
                      size={26}
                      strokeWidth={1.5}
                      className="text-[#946c3e] group-hover:text-[#c6a779]"
                    />
                  </div>

                  <h3 className="font-serif text-2xl mt-5 group-hover:text-[#f8f5ef] transition-colors">
                    {title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#6b6259] group-hover:text-[#d7cfc5] mt-3 transition-colors">
                    {description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      {/* 06. Meet Our Experts */}

      <section className="pb-10 lg:pb-14">
        <div className={container}>
          <div className="reveal flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <span className={label}>Our Expertise</span>

              <h2 className={`${heading} mt-3`}>
                Passion meets creativity.
              </h2>

              <p className={`${paragraph} mt-4`}>
                Explore the different areas of our salon
                expertise.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium border-b border-[#946c3e] pb-2 self-start sm:self-auto hover:text-[#946c3e]"
            >
              View All Services
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 card-group">
            {experts.map((expert) => (
              <Link
                to="/experts"
                key={expert.title}
                className="animate-card group relative overflow-hidden rounded-2xl block"
              >
                <img
                  src={expert.image}
                  alt={expert.title}
                  loading="lazy"
                  className="w-full h-95 object-cover group-hover:scale-110 motion-reduce:group-hover:scale-100 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 text-white flex justify-between items-end gap-3">
                  <div>
                    <p className="text-xs text-[#e6d2b3] mb-2">
                      {expert.subtitle}
                    </p>

                    <h3 className="font-serif text-2xl">
                      {expert.title}
                    </h3>
                  </div>

                  <span className="shrink-0 w-11 h-11 rounded-full border border-white/70 flex items-center justify-center group-hover:bg-[#f8f5ef] group-hover:text-black transition-colors duration-300">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 07. Our Philosophy */}

      <section className="bg-[#201c19] text-[#f8f5ef] py-10 lg:py-14">
        <div className={`${container} text-center reveal`}>
          <span className="text-xs uppercase tracking-[0.3em] text-[#c6a779]">
            The Delux Philosophy
          </span>

          {/* <div className="text-[#c6a779] text-7xl font-serif mt-6 leading-none">
            “
          </div> */}

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-relaxed max-w-4xl mx-auto">
            Beauty isn't about becoming someone else.
            <span className="block italic text-[#c6a779]">
              It's about feeling more like yourself.
            </span>
          </h2>

          {/* <div className="w-16 h-px bg-[#c6a779] mx-auto my-8" /> */}

          <span className="text-sm tracking-[0.3em] uppercase">
            Delux Salon
          </span>
        </div>
      </section>

      {/* 08. Frequently Asked Questions */}

      <section className="py-10 lg:py-14">
        <div
          className={`${container} grid lg:grid-cols-[0.8fr_1.2fr] gap-8 lg:gap-16`}
        >
          <div className="reveal">
            <span className={label}>
              Have a Question?
            </span>

            <h2 className={`${heading} mt-3`}>
              Frequently asked questions.
            </h2>

            <p className={`${paragraph} mt-5`}>
              Find answers to common questions before
              planning your next salon visit.
            </p>

            <Link
              to="/booking"
              className={`${button} mt-6`}
            >
              Contact Us
              <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="reveal space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border border-[#e2d7c7] rounded-xl bg-[#fcfaf6]"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden px-5 py-5 font-medium text-sm sm:text-base">
                  {faq.question}

                  <Plus
                    size={20}
                    className="shrink-0 text-[#946c3e] group-open:rotate-45 transition-transform duration-300 motion-reduce:transition-none"
                  />
                </summary>

                <p className={`${paragraph} px-5 pb-5`}>
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 09. Appointment Booking CTA */}

      <section className="pb-16 lg:pb-20">
        <div className={container}>
          <div className="reveal bg-[#e9dfd0] rounded-3xl px-6 py-12 sm:px-12 lg:py-16 text-center relative overflow-hidden">
            <Sparkles
              size={170}
              strokeWidth={0.5}
              aria-hidden="true"
              className="absolute -top-12 -right-10 text-[#c9b699] pointer-events-none"
            />

            <div className="relative">
              <span className={label}>
                Make Time for Yourself
              </span>

              <h2 className={`${heading} mt-4`}>
                Your next great look
                <span className="block italic text-[#946c3e]">
                  starts here.
                </span>
              </h2>

              <p className={`${paragraph} max-w-xl mx-auto mt-5`}>
                A fresh haircut, a little self-care or a
                completely new look. Discover your next
                salon experience with Delux.
              </p>

              <Link
                to="/booking"
                className={`${button} mt-8`}
              >
                Book Your Appointment
                <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
