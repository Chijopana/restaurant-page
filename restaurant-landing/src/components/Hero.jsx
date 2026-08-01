import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-end bg-cover bg-center"
      style={{ backgroundImage: "url('/src/assets/images/restaurant.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#1c1410] via-[#1c1410]/60 to-[#1c1410]/10" />

      <motion.div
        className="relative px-6 md:px-16 pb-20 max-w-2xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="uppercase tracking-[0.3em] text-[#b8923f] text-xs font-medium mb-4">
          Cocina italiana · Desde 2010
        </p>
        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-medium text-[#f8f1e3] leading-[1.05] mb-6">
          Mi<span className="text-[#a3341f]">Restaurante</span>
        </h2>
        <p className="text-[#f8f1e3]/80 text-lg mb-8 max-w-md">
          Ingredientes frescos, recetas de siempre y una mesa que te espera.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link
            to="/reservation"
            className="bg-[#a3341f] hover:bg-[#8a2b1a] text-[#f8f1e3] font-medium py-3 px-7 rounded-full transition-colors duration-300"
          >
            Reserva tu mesa
          </Link>
          <Link
            to="/menu"
            className="border border-[#f8f1e3]/40 hover:border-[#f8f1e3] text-[#f8f1e3] font-medium py-3 px-7 rounded-full transition-colors duration-300"
          >
            Ver menú
          </Link>
        </div>
      </motion.div>
    </section>
  );
}