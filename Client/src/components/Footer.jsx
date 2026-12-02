import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa6";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/#services" },
  { name: "Our Experts", path: "/experts" },
  { name: "Gallery", path: "/gallery" },
];

const moreLinks = [
  { name: "Membership", path: "/membership" },
  { name: "Special Offers", path: "/offers" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    icon: FaInstagram,
    name: "Instagram",
    url: import.meta.env.VITE_INSTAGRAM_URL,
  },
  {
    icon: FaFacebookF,
    name: "Facebook",
    url: import.meta.env.VITE_FACEBOOK_URL,
  },
  {
    icon: FaYoutube,
    name: "YouTube",
    url: import.meta.env.VITE_YOUTUBE_URL,
  },

   {
    icon: FaWhatsapp,
    name: "whatsapp",
    url: import.meta.env.VITE_WHATSAPP_URL,
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect newsletter API here
    setMessage("Thank you for your interest! Stay tuned for exciting updates.");
  };

  const linkStyle =
    "text-sm text-white/70 transition-colors duration-200 hover:text-[#c9a96e]";

  return (
    <footer className="w-full bg-[#151515] text-white">

      {/* Section 1 - Newsletter */}

      <section className="border-b border-white/15 bg-[#1c1c1c]">
        <div className="mx-auto grid max-w-7xl items-center
        gap-6 px-5 py-7 md:grid-cols-2 lg:px-8">

          <div className="flex items-center gap-4">
            <Mail
              size={45}
              strokeWidth={1.3}
              className="shrink-0 text-[#c9a96e]"
            />

            <div>
              <h2 className="font-serif text-2xl sm:text-3xl">
                Stay in the Beauty Loop
              </h2>

              <p className="mt-1 text-xs leading-relaxed
              text-white/65 sm:text-sm">
                Be the first to know about special offers,
                new services, and salon updates.
              </p>
            </div>
          </div>

          {/* Subscribe Form */}

          <div>
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-2 sm:flex-row sm:gap-0"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                required
                className="min-w-0 w-full rounded-md bg-white
                px-4 py-3 text-sm text-[#171717] outline-none
                focus:ring-2 focus:ring-[#b99a60]
                sm:rounded-r-none"
              />

              <button
                type="submit"
                className="flex shrink-0 cursor-pointer items-center
                justify-center gap-2 rounded-md bg-linear-to-r
                from-[#b99a60] to-[#92703a] px-6 py-3
                text-sm font-semibold text-white
                transition-colors hover:from-[#a58145]
                hover:to-[#76572a] sm:rounded-l-none"
              >
                Subscribe
                <ArrowRight size={17} />
              </button>
            </form>

            {message && (
              <p
                role="status"
                className="mt-2 text-xs text-[#0fe18a]"
              >
                {message}
              </p>
            )}
          </div>

        </div>
      </section>


      {/* Section 2 - Main Footer */}

      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8
        sm:grid-cols-6 lg:grid-cols-[1.3fr_1.5fr_0.8fr_0.8fr_0.9fr]">

          {/* Salon Logo */}

          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link to="/" className="inline-block">
              <h2 className="font-serif text-4xl leading-none">
                Deluxe{" "}
                <span className="italic text-[#c9a96e]">
                  Salon
                </span>
              </h2>

              <p className="mt-2 text-[9px] font-semibold
              tracking-[2.5px] text-white/80">
                HAIR • BEAUTY • WELLNESS
              </p>
            </Link>
          </div>


          {/* Contact Information */}

          <div className="col-span-2 space-y-4 sm:col-span-3 lg:col-span-1
          xl:border-r xl:border-white/15 xl:pr-5">

            <div className="flex items-start gap-3">
              <MapPin
                size={19}
                className="shrink-0 text-[#c9a96e]"
              />

              <p className="text-sm leading-relaxed text-white/70">
                {import.meta.env.VITE_SALON_ADDRESS ||
                  "Simri Bhaktiarpur, Kasimpur, Bihar, India"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Phone
                size={18}
                className="shrink-0 text-[#c9a96e]"
              />

              <a
                href={`tel:${import.meta.env.VITE_SALON_PHONE || "+91 9217-232-660"}`}
                className={linkStyle}
              >
                {import.meta.env.VITE_SALON_PHONE ||
                  "+91 9217-232-660"}
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Mail
                size={18}
                className="shrink-0 text-[#c9a96e]"
              />

              <a
                href={`mailto:${import.meta.env.VITE_SALON_EMAIL || "support@earthix.in"}`}
                className={`${linkStyle} break-all`}
              >
                {import.meta.env.VITE_SALON_EMAIL ||
                  "support@earthix.in"}
              </a>
            </div>

          </div>


          {/* Quick Links */}

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-sm font-semibold">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className={linkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>


          {/* More Links */}

          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="mb-3 text-sm font-semibold">
              More
            </h3>

            <ul className="space-y-2">
              {moreLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className={linkStyle}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Social Media */}
          <div className="col-span-2 lg:col-span-1
          xl:border-l xl:border-white/15 xl:pl-6">
            <h3 className="mb-4 text-sm font-semibold">
              Get Social
            </h3>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon: Icon, name, url }) => {
                const href = url?.trim();
                const icon = <Icon size={23} aria-hidden="true" />;

                return href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="text-[#c9a96e] transition-colors
                    duration-200 hover:text-white"
                  >
                    {icon}
                  </a>
                ) : (
                  <span key={name} role="img" aria-label={name} className="text-[#c9a96e]">
                    {icon}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Section 3 - Copyright & Policies */}

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center
        justify-center gap-3 border-t border-white/20
        py-5 text-center lg:flex-row lg:gap-5">

          <p className="text-xs text-white/65">
            © {new Date().getFullYear()} Deluxe Salon.
            All Rights Reserved.
          </p>

          <span className="hidden h-3 w-px bg-white/30 lg:block" />

          <div className="flex flex-wrap items-center
          justify-center gap-x-4 gap-y-2">

            <Link
              className="text-xs text-white/65 "
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-white/30" />

            <span
              
              className="text-xs text-white/65 "
            >
              Terms of Service
            </span>

            <span className="h-3 w-px bg-white/30" />

            <span
            
              className="text-xs text-white/65 "
            >
              Accessibility
            </span>

          </div>
        </div>
      </div>


      {/* Section 4 - Developer Credit */}

      <div className="border-t border-white/10
      bg-[#111111] px-5 py-3 text-center">

        <p className="text-xs tracking-wide text-white/60">
          Developed by{" "}

          <a
            href={import.meta.env.VITE_EARTHIX_URL || "https://earthix.in/"}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#c9a96e]
            transition-colors duration-200
            hover:text-white hover:underline"
          >
            Earthix
          </a>
        </p>

      </div>

    </footer>
  );
};
export default Footer;



