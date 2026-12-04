
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  CalendarDays,
} from "lucide-react";

// Navigation links
const navLinks = [
   { name: "About", path: "/about" },
  { name: "Our Experts", path: "/experts" },
  { name: "Membership", path: "/membership" },
   { name: "Gallery", path: "/gallery" },
 
];

// Services dropdown
const services = [
  { name: "Hair Cutting & Styling", path: "/services/hair" },
  { name: "Hair Coloring", path: "/services/hair-coloring" },
  { name: "Skin & Facial", path: "/services/skinfacial" },
  { name: "Makeup & Bridal", path: "/services/makeupbridal" },
  { name: "Spa & Wellness", path: "/services/spawellness" },
  { name: "Manicure & Pedicure", path: "/services/manicurepedicure" },
];

const Navbar = ({ showAppointmentButton = true, centerLinks = false }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setServiceOpen(false);
  };

  const navStyle = ({ isActive }) =>
    `relative py-2 text-[15px] font-medium 
    transition-colors duration-200 hover:text-[#a58145]
    ${
      isActive
        ? "text-[#a58145] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#a58145]"
        : "text-[#242424]"
    }`;

  return (
    <header className="relative z-50 w-full bg-[#faf7f2] border-b border-[#e7ded0]">

      <nav className={`mx-auto flex max-w-[1600px] items-center
      justify-between gap-5 px-4 py-3 sm:px-6 lg:px-8 xl:px-12 ${centerLinks ? "lg:grid lg:grid-cols-[1fr_auto_1fr]" : ""}`}>

        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="shrink-0 justify-self-start">
          <h1 className="font-serif text-[28px] font-semibold 
          leading-none tracking-tight text-[#171717] sm:text-[34px]">
            Deluxe{" "}
            <span className="italic font-medium text-[#a58145]">
              Salon
            </span>
          </h1>

          <p className="mt-1 text-center text-[8px] font-semibold 
          tracking-[2px] text-[#59544d] sm:text-[9px]">
            HAIR • BEAUTY • WELLNESS
          </p>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-5 lg:flex xl:gap-8">

          <NavLink to="/" end className={navStyle}>
            Home
          </NavLink>

          {/* Services Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setServiceOpen(!serviceOpen)}
              aria-expanded={serviceOpen}
              aria-controls="desktop-services"
              onKeyDown={(e) => {
                if (e.key === "Escape") setServiceOpen(false);
              }}
              className="flex items-center gap-1 py-2 text-[15px] 
              font-medium text-[#242424] transition-colors 
              hover:text-[#a58145] cursor-pointer"
            >
              Services

              <ChevronDown
                size={16}
                className={`transition-transform duration-200 
                ${serviceOpen ? "rotate-180" : ""}`}
              />
            </button>

            {serviceOpen && (
              <div
                id="desktop-services"
                className="absolute left-0 top-full w-64 rounded-lg 
                border border-[#e7ded0] bg-[#faf7f2] p-2 shadow-lg"
              >
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    onClick={closeMenu}
                    className="block rounded-md px-4 py-3 text-sm 
                    text-[#333333] transition-colors 
                    hover:bg-[#efe6d8] hover:text-[#956e32]"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Other Navigation Links */}
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navStyle}
              onClick={closeMenu}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Appointment Button */}
        {showAppointmentButton && (
          <Link
            to="/booking"
            onClick={closeMenu}
            className="hidden shrink-0 items-center justify-center gap-2
            rounded-lg bg-linear-to-r from-[#b99a60] to-[#92703a]
            px-4 py-3 text-sm font-semibold text-white shadow-sm
            transition-colors duration-200 hover:from-[#a58145]
            hover:to-[#76572a] lg:flex xl:px-5"
          >
            <CalendarDays size={19} />
            Book Appointment
          </Link>
        )}

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(!menuOpen);
            setServiceOpen(false);
          }}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="rounded-md p-2 text-[#171717] 
          transition-colors hover:bg-[#efe6d8] lg:hidden"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="absolute left-0 top-full w-full 
          max-h-[75vh] overflow-y-auto border-t border-[#e7ded0]
          bg-[#faf7f2] px-5 py-4 shadow-lg lg:hidden"
        >
          <div className="flex flex-col gap-2">

            <NavLink to="/" end className={navStyle} onClick={closeMenu}>
              Home
            </NavLink>

            {/* Mobile Services Dropdown */}
            <button
              type="button"
              onClick={() => setServiceOpen(!serviceOpen)}
              aria-expanded={serviceOpen}
              aria-controls="mobile-services"
              className="flex items-center justify-between py-3 
              text-[15px] font-medium text-[#242424]"
            >
              Services

              <ChevronDown
                size={19}
                className={`transition-transform duration-200
                ${serviceOpen ? "rotate-180" : ""}`}
              />
            </button>

            {serviceOpen && (
              <div
                id="mobile-services"
                className="ml-2 flex flex-col gap-1 
                border-l-2 border-[#c9a96e] pl-4"
              >
                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    onClick={closeMenu}
                    className="rounded-md px-3 py-2.5 text-sm 
                    text-[#555555] hover:bg-[#efe6d8] 
                    hover:text-[#956e32]"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={navStyle}
                onClick={closeMenu}
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Appointment Button */}
            {showAppointmentButton && (
              <Link
                to="/booking"
                onClick={closeMenu}
                className="mt-3 flex w-full items-center justify-center
                gap-2 rounded-lg bg-linear-to-r from-[#b99a60]
                to-[#92703a] px-5 py-3.5 text-sm font-semibold text-white"
              >
                <CalendarDays size={19} />
                Book Appointment
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
