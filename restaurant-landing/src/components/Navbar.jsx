import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 text-white fixed w-full z-20 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4 md:p-6">
        <motion.h1
          className="text-2xl md:text-3xl font-extrabold tracking-wide drop-shadow-md cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          MiRestaurante
        </motion.h1>

        {/* Menú desktop */}
        <ul className="hidden md:flex gap-8 text-lg font-medium">
          <li>
            <Link to="/" className="hover:text-yellow-200 transition-colors duration-300">Home</Link>
          </li>
          <li>
            <Link to="/menu" className="hover:text-yellow-200 transition-colors duration-300">Menú</Link>
          </li>
          <li>
            <Link to="/reservation" className="hover:text-yellow-200 transition-colors duration-300">Reserva</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-200 transition-colors duration-300">Contacto</Link>
          </li>
        </ul>

        {/* Menú móvil */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <FaBars size={24} />
          </button>
        </div>
      </div>

      {/* Dropdown móvil */}
      {isOpen && (
        <motion.ul
          className="md:hidden bg-gradient-to-b from-red-600 via-orange-500 to-yellow-400 text-white flex flex-col items-center gap-4 py-4 shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <li><Link to="/" onClick={() => setIsOpen(false)} className="hover:text-yellow-200 transition-colors duration-300">Home</Link></li>
          <li><Link to="/menu" onClick={() => setIsOpen(false)} className="hover:text-yellow-200 transition-colors duration-300">Menú</Link></li>
          <li><Link to="/reservation" onClick={() => setIsOpen(false)} className="hover:text-yellow-200 transition-colors duration-300">Reserva</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)} className="hover:text-yellow-200 transition-colors duration-300">Contacto</Link></li>
        </motion.ul>
      )}
    </nav>
  );
}
