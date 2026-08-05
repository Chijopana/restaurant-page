import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menú" },
  { to: "/reservation", label: "Reserva" },
  { to: "/reviews", label: "Opiniones" },
  { to: "/contact", label: "Contacto" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-30 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#f8f1e3] border-[#1c1410]/10 shadow-sm"
          : "bg-[#1c1410]/35 backdrop-blur-md border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">
        <Link
          to="/"
          className={`font-display text-2xl font-medium tracking-wide transition-colors duration-300 ${
            scrolled ? "text-[#1c1410]" : "text-[#f8f1e3]"
          }`}
        >
          Mi<span className="text-[#a3341f]">Restaurante</span>
        </Link>

        <ul className="hidden md:flex gap-9 text-sm font-medium">
          {links.map(({ to, label }) => (
            <li key={to} className="relative">
              <Link
                to={to}
                className={`pb-1 transition-colors duration-300 ${
                  scrolled ? "text-[#1c1410]/70 hover:text-[#1c1410]" : "text-[#f8f1e3]/80 hover:text-[#f8f1e3]"
                }`}
              >
                {label}
              </Link>
              {pathname === to && (
                <motion.div
                  layoutId="nav-underline"
                  className={`absolute -bottom-0.5 left-0 right-0 h-[2px] ${
                    scrolled ? "bg-[#a3341f]" : "bg-[#b8923f]"
                  }`}
                />
              )}
            </li>
          ))}
        </ul>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden transition-colors duration-300 ${scrolled ? "text-[#1c1410]" : "text-[#f8f1e3]"}`}
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="md:hidden bg-[#f8f1e3] flex flex-col items-center gap-1 py-4 shadow-lg overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {links.map(({ to, label }) => (
              <li key={to} className="w-full text-center">
                <Link
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2.5 text-sm font-medium ${
                    pathname === to ? "text-[#a3341f]" : "text-[#1c1410]/70"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
}