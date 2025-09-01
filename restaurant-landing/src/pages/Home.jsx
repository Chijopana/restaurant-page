import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero principal */}
      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('/src/assets/images/restaurant.jpg')" }}
      >
        {/* Overlay degradado */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-red-600/40 to-yellow-400/20"></div>

        <motion.div
          className="relative text-center px-6 py-12 md:py-24 max-w-3xl rounded-3xl backdrop-blur-md bg-black/40 shadow-2xl"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h2
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-xl text-yellow-100"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            Bienvenido a <span className="text-red-500">MiRestaurante</span>
          </motion.h2>

          <motion.p
            className="mb-8 text-lg sm:text-xl md:text-2xl text-white/90 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Delicias que conquistan tu paladar y momentos que recordarás.
          </motion.p>

          <motion.div
            className="flex justify-center gap-4 flex-wrap"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <Link
              to="/reservation"
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              Reserva tu mesa
            </Link>
            <Link
              to="/menu"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-6 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              Ver Menú
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Sección de bienvenida breve */}
      <section className="py-16 px-6 bg-yellow-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-red-600 mb-4 drop-shadow-md">
            Sabores que enamoran
          </h3>
          <p className="text-gray-700 text-lg md:text-xl">
            En MiRestaurante combinamos ingredientes frescos, pasión y creatividad para ofrecerte una experiencia culinaria inolvidable. Descubre nuestro menú y reserva tu mesa hoy mismo.
          </p>
        </div>
      </section>
    </div>
  );
}
